-- Create the Database
CREATE DATABASE CricketManagement;
USE CricketManagement;

-- 1. Tournaments Table
CREATE TABLE Tournaments (
    TournamentID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    StartDate DATE,
    EndDate DATE,
    HostCountry VARCHAR(50)
);

-- 2. Teams Table
CREATE TABLE Teams (
    TeamID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Coach VARCHAR(100),
    CaptainID INT,
    HomeGround VARCHAR(100)
);

-- 3. Players Table
CREATE TABLE Players (
    PlayerID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    DateOfBirth DATE,
    Role VARCHAR(30) CHECK (Role IN ('Batsman', 'Bowler', 'All-Rounder', 'Wicketkeeper')),
    BattingStyle VARCHAR(50),
    BowlingStyle VARCHAR(50),
    TeamID INT,
    FOREIGN KEY (TeamID) REFERENCES Teams(TeamID) ON DELETE SET NULL
);

-- Add Captain Foreign Key to Teams Table
ALTER TABLE Teams
ADD CONSTRAINT FK_TeamCaptain 
FOREIGN KEY (CaptainID) REFERENCES Players(PlayerID) ON DELETE SET NULL;

-- 4. Matches Table
CREATE TABLE Matches (
    MatchID INT PRIMARY KEY AUTO_INCREMENT,
    TournamentID INT,
    Team1ID INT,
    Team2ID INT,
    MatchDate DATETIME,
    Venue VARCHAR(100),
    WinningTeamID INT,
    PlayerOfTheMatchID INT,
    FOREIGN KEY (TournamentID) REFERENCES Tournaments(TournamentID) ON DELETE CASCADE,
    FOREIGN KEY (Team1ID) REFERENCES Teams(TeamID) ON DELETE CASCADE,
    FOREIGN KEY (Team2ID) REFERENCES Teams(TeamID) ON DELETE CASCADE,
    FOREIGN KEY (WinningTeamID) REFERENCES Teams(TeamID) ON DELETE SET NULL,
    FOREIGN KEY (PlayerOfTheMatchID) REFERENCES Players(PlayerID) ON DELETE SET NULL
);

-- 5. Player Statistics Table
CREATE TABLE PlayerStatistics (
    StatID INT PRIMARY KEY AUTO_INCREMENT,
    PlayerID INT,
    Format VARCHAR(20),
    MatchesPlayed INT DEFAULT 0,
    RunsScored INT DEFAULT 0,
    HighestScore INT DEFAULT 0,
    BattingAverage DECIMAL(5,2),
    WicketsTaken INT DEFAULT 0,
    BowlingAverage DECIMAL(5,2),
    FOREIGN KEY (PlayerID) REFERENCES Players(PlayerID) ON DELETE CASCADE
);

-- Seed Data (from user request)
INSERT INTO Tournaments (Name, StartDate, EndDate, HostCountry) 
VALUES ('ICC T20 World Cup', '2026-02-10', '2026-03-20', 'India');

INSERT INTO Teams (Name, Coach, HomeGround) 
VALUES 
('India', 'Rahul Dravid', 'Wankhede Stadium'),
('Australia', 'Andrew McDonald', 'MCG');

INSERT INTO Players (FirstName, LastName, DateOfBirth, Role, BattingStyle, BowlingStyle, TeamID) 
VALUES 
('Rohit', 'Sharma', '1987-04-30', 'Batsman', 'Right-hand bat', 'Right-arm offbreak', 1),
('Jasprit', 'Bumrah', '1993-12-06', 'Bowler', 'Right-hand bat', 'Right-arm fast', 1),
('Pat', 'Cummins', '1993-05-08', 'Bowler', 'Right-hand bat', 'Right-arm fast', 2),
('Glenn', 'Maxwell', '1988-10-14', 'All-Rounder', 'Right-hand bat', 'Right-arm offbreak', 2);

UPDATE Teams SET CaptainID = 1 WHERE TeamID = 1;
UPDATE Teams SET CaptainID = 3 WHERE TeamID = 2;

INSERT INTO Matches (TournamentID, Team1ID, Team2ID, MatchDate, Venue, WinningTeamID, PlayerOfTheMatchID)
VALUES (1, 1, 2, '2026-02-15 19:30:00', 'Wankhede Stadium', 1, 2);

INSERT INTO PlayerStatistics (PlayerID, Format, MatchesPlayed, RunsScored, HighestScore, BattingAverage)
VALUES (1, 'T20I', 151, 3974, 121, 31.79);
