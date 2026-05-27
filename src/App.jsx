import { useState, useEffect, useRef, useMemo, Component } from 'react';
import Globe from 'react-globe.gl';

// ─── BRAND ────────────────────────────────────────────────────────────────────
const HT_ORANGE = '#E8500A';
const HT_DARK = '#FFFFFF';
const HT_CARD = '#F7F4EF';
const HT_BORDER = '#E7DED3';
const HT_MUTED = '#746B61';
const HT_TEXT = '#0B0D12';
const HT_SOFT = '#FFFCF7';
const HT_CHAMPAGNE = '#C6A15B';
const LOGO_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAABFFBMVEX///8AAAC+vr6ioqL+//3+/v/zYCXDw8Pk5OSWlpbw8PD4+PiwsLD+//tZWVlsbGzW1tbob0Lz7ODzXh4dHR3z6uLyzr4ZGRn10r7ohmkSEhJgYGDr6+v39/fqsJjMzMzqVBDqhV6IiIhQUFDvWQDR0dHpXSDz1MnvuqSoqKiBgYFJSUl5eXnyYR/zWBHpUw8tLS389/AmJib3VRA4OTntoYbpeE3iVwDeVA/ldULrnYTuxKz4zsLbfU/oj2/nybvZl3j14tfZjmTo0svbhFrvXwDdgGXaXiXmkm7kfVvx4+DhtJ7ljmrYd0PstKPYhmbSai/rZzngaC7srJDodD7XcU33Wyz4WADrsZnyRQDnpJPYWRCQ3npiAAAIvElEQVR4nO2b+1vaSBfHZzAJmBBFY7JeuARNE1AymKKgxrWmsvVS667Qrd32//8/9kwSLiL4Pr7Cpviczy8wk4TnfJ2Zc5mMhCAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAI8uZ5t5tJ2oSZotQo3UraiFlR3VyqVvcppemkLZkVWzSiWhCTNmVGZLZ3Yo17u9mMkrQ5syGzT3vsL1fzSZszC1KUbmeqS5uRyt1C0vbMAFiMfOgy2doBfYtORyB5uinHjSxfltuJ2jNFlP58VNVBL8xZupyEOdOnEKUxinPYbLXqR8ddJ9Ip770RiYUcISLxvn+ts+aJv+6cFj/97gvhpWVKFxO2bhqUQB/x7y3rLBw75QMheuU8INAQwfWUkrbv1ZQgunt/mmzFIdzZEPLRgQ/Fv+CNwj7dn/fon4E56jXZw63HWzxjC66JCOLk0KtmKF1I1L7XkxUEta01zs4VGLMwJVXbztD1bbo534OYgWVWMf84I05bECP3QvxyNF1DZEqzSRk3FapE9Y60FU8g/qc4FgrKpSf0FIowiAeJWTcNqoQUmXnKvxbDpcgH8soggxIqR6k86ek5IJcj6op1rQoiSLsqq1wgDGd36BbxYK7z06xCHMb8cNmJavsW1iJo1P8evmd5rqP+Np+k9ir/CktP3bhV4VMkxyr3NTfRPdm5Tt1A4RU7FnquU223Va7wow4Kvc9RZ4nuJGfgq9klZIO14wbIVG/bKkzTbgANI1b4ju4lZt/rAYXlxm00hIIoEkE9b4NHLULM977o0T25uVYIK6z8cAtjN4gO/opP7hxIVY24Y75n6RYhZ42mqoN/iYM8eNKT35sn3R9hccFJzbWnqSngSzt6u+hFbUhNYTT1Wx/aYjyui3Ode6dSxDGtU7XyVzdedaoKY/fphvCwEfUs0XfJGfhqcsvEu7fOwK/crdz6q+G8hKE7hjwVag6Rq8xv0qStfA3igUyKls2Dg3d61WmeVAIPBjGOH54Hcud7GULCskC8S3YVpjREDe42fv60O51O+WO52Wx/Bg9EdmguaSNfx4FCDMty+quOeI5R7t5VfCdyPvMdKzhVSNwOG/c66QUL4GrV63/fn2s/E3IABdQZK8fhAmZqt9lpfzoJwkoRQkUtSeOmQoYqhJw0rrlEzzjpfKmce1D4X8h8DNP0/Xzv0oSk9guEVNzLu277r+tiQAoXhMS7UlDfv4nX+gsHechjDluNr4buFTw/uLi4CfOZ0lvYDw6pht7EMw6/XF42/z7xAy/unn8v0+MdrT155ZvZoXtv6D1woUa3H624XG3+N7tHyC3TvcVSRhYVOZfePqB08ZfbQxTGNwThyX3i+PMkcnWpf1Khlvp1goQQbyMJI6r6KqILfCctbEK/oA6pFh/9aQqldKqU+1WPKAjDX4flCkScdCMZM8i/HLoR8QFS5pgLGK4g/h4n0Pq6sR62V/nr7N6Nxvp6+FZUTk0C/jaF9LgLkx7JKSMdr08Z/H+YxZj1YAadB2ZZ5gNjX4lXZqbJrFbjD9YyYNDOTYtZDdYwG0dF4tVNy4L2A9xjsk7Ao8UklPDAwhhKEx6oySMdr/fIfsPUJEkzLeeeMcmVTPZwDNWCJjHLZMz9Zt2r5EPDtTVQZUGvduPV4ZM/An8aydXKYXY2SWFhwoX/UOGNYdyDtacOzFJbcm3fMRxSdm33cN1xfNO2bZ0UH0DIuuEYK5rdWieO80NzteMPjlG0XdsOFS6k0stgz048JdP8YBT08ZfAlFaHZt0itDdLKTm9Rukyvzu9Cz17vamcy0OgGe6bRmKrrGhSi28kCUegMHwJUYbBCt/kmu43rtCS2Hfe3IB+vg/qMCnc6tY1TYoU5nilNHS6BOwPi3uucG3Yuaa5QvhciD4If7ExfCo1H+Z6vG9pCtoiPFBocYVqq6+QRUqIKWmxwiJ3oqDQWucKLUkrCyIJTHgCFL5fG1X427DC4eAfK8zF158q3F+bukJlvEKuRDAlaTCGExVGvEShsj84E/ZY4aBvWgoFoa+QjCoUYoXdqSuEtPWgl/ZECmu7s1WorQeApo0fwx9jZmm4DgNbs92XK3xfGszRSM0edM9YoQYBrqVNmKXjFGpNJ3CuwKd2Xq5wDa7updLyQA1ntgpdCOnMZKOeRqhPVChJEPeZrbHzlyvskfovFVYM3/fdCQrH+VJJa8CfxLJWgv9H4V50Klzuq8nNWmFrgqeZrNBtGvyPAnlpL/V+gUK4UnhP422cyNNkU7NSGEd8LuxpPHxGobYRP94vF59XmF7aWtomg4hPtml8TnrW0UIc5DRjIn69Hy2eRvxwy3eolHxeYU/HMwqzSzu935ruGKpRPISi0A4zGEEl167G+CFKAVJxDTwN08zvXMxZrJxHizIZKRWfV5gaVbj4RCH0zEKhpwf3mmQGuqCvgsLLQPcEcs00VvR0LzAjhQ8aO9M9T29qLjsluufbLivrujf4GSUv80HZkvOQhMr5PFeYzuejzLuUz8u1UEde5rZvFvKKzJPrbAGeW+Bq4BH+A6FCMerbCX/r9VT+sVxJclv1oFPnNdFR/YSQLoNBhGrpCCLligDVk6SxVotXT5p94x1ZrmtL31r1H4NBHJSI2cG/CI1WT9uk/zWunnZHSstQYabfnMppKr/BQszgHkpcxhqNK0JWV6xGiMl+wqxUy1Dqhvc16l2yyqvkRgNK4sPBz0xSGE7GmH35fypUHiucyoZkULmrcO50vxLByybPiBv8zIFAVKfX5LsYn+NGJRjs4OQXesDqS/UbYHGmGn+HRScu9i7E96cHz4WEvyX3m7PaMxcfb6CJw7tNovBoM3E+/lEtdvo9GfwIpSD2RQlcrsBPq5Hw9Cg/gaAKPZKxGEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQ8i/Y0P7bJe04DwAAAABJRU5ErkJggg==';

// ─── DADOS ────────────────────────────────────────────────────────────────────
const CITY_COORDS = {
  Porto: { lat: 41.1579, lng: -8.6291 },
  Lisboa: { lat: 38.7169, lng: -9.1399 },
  Madrid: { lat: 40.4168, lng: -3.7038 },
  Londres: { lat: 51.5074, lng: -0.1278 },
  Paris: { lat: 48.8566, lng: 2.3522 },
  Berlim: { lat: 52.52, lng: 13.405 },
  'Rio de Janeiro': { lat: -22.9068, lng: -43.1729 },
  Riyadh: { lat: 24.7136, lng: 46.6753 },
  Miami: { lat: 25.7617, lng: -80.1918 },
  Barcelona: { lat: 41.3851, lng: 2.1734 },
  Amesterdão: { lat: 52.3676, lng: 4.9041 },
  Milão: { lat: 45.4654, lng: 9.1859 },
  Munique: { lat: 48.1351, lng: 11.582 },
  Dubai: { lat: 25.2048, lng: 55.2708 },
  'Nova Iorque': { lat: 40.7128, lng: -74.006 },
  Bucareste: { lat: 44.4268, lng: 26.1025 },
};

// Reconhecimento flexível de cidades: usa lista local, cache e OpenStreetMap/Nominatim.
const normalizeText = (txt = '') =>
  txt
    .toString()
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, ' ');

const CITY_ALIASES = {
  porto: 'Porto',
  lisboa: 'Lisboa',
  lisbon: 'Lisboa',
  madrid: 'Madrid',
  londres: 'Londres',
  london: 'Londres',
  paris: 'Paris',
  berlim: 'Berlim',
  berlin: 'Berlim',
  'rio de janeiro': 'Rio de Janeiro',
  riyadh: 'Riyadh',
  riad: 'Riyadh',
  miami: 'Miami',
  barcelona: 'Barcelona',
  amesterdao: 'Amesterdão',
  amsterdam: 'Amesterdão',
  milao: 'Milão',
  milan: 'Milão',
  munique: 'Munique',
  munich: 'Munique',
  dubai: 'Dubai',
  'nova iorque': 'Nova Iorque',
  'new york': 'Nova Iorque',
  bucareste: 'Bucareste',
  bucharest: 'Bucareste',
};

const CITY_COUNTRIES = {
  // Portugal
  Lisboa: 'Portugal', Porto: 'Portugal', Braga: 'Portugal', Coimbra: 'Portugal',
  Setúbal: 'Portugal', Faro: 'Portugal', Leiria: 'Portugal', Évora: 'Portugal',
  Aveiro: 'Portugal', Viseu: 'Portugal', Guimarães: 'Portugal', Funchal: 'Portugal',
  Almada: 'Portugal', Amadora: 'Portugal', Barreiro: 'Portugal', Cascais: 'Portugal',
  Loures: 'Portugal', Odivelas: 'Portugal', Oeiras: 'Portugal', Sintra: 'Portugal',
  'Vila Nova de Gaia': 'Portugal', 'Paço de Arcos': 'Portugal',
  'São Paio de Gramaços': 'Portugal', Barcelos: 'Portugal', Caldas: 'Portugal',
  Matosinhos: 'Portugal', Maia: 'Portugal', Gondomar: 'Portugal',
  // Espanha
  Madrid: 'Spain', Barcelona: 'Spain', Valência: 'Spain', Sevilha: 'Spain',
  Bilbao: 'Spain', Saragoça: 'Spain', Málaga: 'Spain', Múrcia: 'Spain',
  Palma: 'Spain', Granada: 'Spain', Valladolid: 'Spain', Alicante: 'Spain',
  Córdoba: 'Spain', 'San Sebastián': 'Spain', Santander: 'Spain',
  Salamanca: 'Spain', Toledo: 'Spain', Burgos: 'Spain', Peníscola: 'Spain',
  'Fuenlabrada': 'Spain', 'Badalona': 'Spain', 'Vitoria-Gasteiz': 'Spain',
  // França
  Paris: 'France', Lyon: 'France', Marselha: 'France', Toulouse: 'France',
  Bordéus: 'France', Nantes: 'France', Estrasburgo: 'France', Lille: 'France',
  Niza: 'France', Rennes: 'France', Montpellier: 'France', Grenoble: 'France',
  Dijon: 'France', Reims: 'France', Caen: 'France', Pau: 'France',
  // Alemanha
  Berlim: 'Germany', Munique: 'Germany', Hamburgo: 'Germany', Colónia: 'Germany',
  Frankfurt: 'Germany', Stuttgart: 'Germany', Düsseldorf: 'Germany', Dortmund: 'Germany',
  Leipzig: 'Germany', Bremen: 'Germany', Hannover: 'Germany', Dresden: 'Germany',
  Nuremberga: 'Germany', Ulm: 'Germany', Oldenburg: 'Germany', Bamberg: 'Germany',
  Bonn: 'Germany', Heidelberg: 'Germany', Ludwigsburg: 'Germany',
  // Itália
  Milão: 'Italy', Roma: 'Italy', Nápoles: 'Italy', Turim: 'Italy',
  Bolonha: 'Italy', Florença: 'Italy', Génova: 'Italy', Veneza: 'Italy',
  Palermo: 'Italy', Bari: 'Italy', Bréscia: 'Italy', Trento: 'Italy',
  Reggio: 'Italy', Sassari: 'Italy', Trieste: 'Italy', Cantù: 'Italy',
  Varese: 'Italy', Virtus: 'Italy', Pesaro: 'Italy',
  // Países Baixos
  Amesterdão: 'Netherlands', Roterdão: 'Netherlands', Haia: 'Netherlands',
  Utrecht: 'Netherlands', Eindhoven: 'Netherlands', Groningen: 'Netherlands',
  Almere: 'Netherlands', Tilburg: 'Netherlands', Leiden: 'Netherlands',
  // Bélgica
  Bruxelas: 'Belgium', Antuérpia: 'Belgium', Gante: 'Belgium', Bruges: 'Belgium',
  Liège: 'Belgium', Namur: 'Belgium', Mons: 'Belgium',
  // Grécia
  Atenas: 'Greece', Tessalónica: 'Greece', Pireu: 'Greece', Patras: 'Greece',
  Heraklion: 'Greece', Larissa: 'Greece', Vólos: 'Greece',
  // Turquia
  Istambul: 'Turkey', Ancara: 'Turkey', Esmirna: 'Turkey', Bursa: 'Turkey',
  Antalya: 'Turkey', Adana: 'Turkey', Konya: 'Turkey', Gaziantep: 'Turkey',
  // Rússia
  Moscovo: 'Russia', 'São Petersburgo': 'Russia', Novosibirsk: 'Russia',
  Ecaterimburgo: 'Russia', Samara: 'Russia', Cazã: 'Russia', Ufa: 'Russia',
  Perm: 'Russia', Krasnodar: 'Russia', CSKA: 'Russia',
  // Polónia
  Varsóvia: 'Poland', Cracóvia: 'Poland', Lodz: 'Poland', Wroclaw: 'Poland',
  Poznan: 'Poland', Gdansk: 'Poland', Szczecin: 'Poland', Lublin: 'Poland',
  Slupsk: 'Poland', Zielona: 'Poland',
  // República Checa
  Praga: 'Czech Republic', Brno: 'Czech Republic', Ostrava: 'Czech Republic',
  Plzen: 'Czech Republic', Olomouc: 'Czech Republic', Nymburk: 'Czech Republic',
  // Hungria
  Budapeste: 'Hungary', Debrecen: 'Hungary', Miskolc: 'Hungary', Pécs: 'Hungary',
  Győr: 'Hungary', Szombathely: 'Hungary',
  // Roménia
  Bucareste: 'Romania', Cluj: 'Romania', Timișoara: 'Romania', Iași: 'Romania',
  Constança: 'Romania', Craiova: 'Romania', Oradea: 'Romania',
  // Sérvia
  Belgrado: 'Serbia', 'Novi Sad': 'Serbia', Niš: 'Serbia', Partizan: 'Serbia',
  Estrela: 'Serbia',
  // Croácia
  Zagreb: 'Croatia', Split: 'Croatia', Rijeka: 'Croatia', Osijek: 'Croatia',
  // Eslovénia
  Liubliana: 'Slovenia', Maribor: 'Slovenia', Celje: 'Slovenia',
  // Eslováquia
  Bratislava: 'Slovakia', Košice: 'Slovakia', Prešov: 'Slovakia',
  // Áustria
  Viena: 'Austria', Graz: 'Austria', Linz: 'Austria', Salzburgo: 'Austria',
  Innsbruck: 'Austria',
  // Suíça
  Zurique: 'Switzerland', Genebra: 'Switzerland', Basileia: 'Switzerland',
  Berna: 'Switzerland', Lausanne: 'Switzerland',
  // Suécia
  Estocolmo: 'Sweden', Gotemburgo: 'Sweden', Malmö: 'Sweden', Uppsala: 'Sweden',
  Solna: 'Sweden',
  // Noruega
  Oslo: 'Norway', Bergen: 'Norway', Trondheim: 'Norway', Stavanger: 'Norway',
  // Dinamarca
  Copenhaga: 'Denmark', Aarhus: 'Denmark', Odense: 'Denmark',
  // Finlândia
  Helsínquia: 'Finland', Tampere: 'Finland', Turku: 'Finland', Espoo: 'Finland',
  // Islândia
  Reiquiavique: 'Iceland',
  // Irlanda
  Dublin: 'Ireland', Cork: 'Ireland', Galway: 'Ireland', Limerick: 'Ireland',
  Killorglin: 'Ireland', Belfast: 'Ireland',
  // Inglaterra / UK
  Londres: 'Great Britain', Manchester: 'Great Britain', Birmingham: 'Great Britain',
  Liverpool: 'Great Britain', Leeds: 'Great Britain', Bristol: 'Great Britain',
  Sheffield: 'Great Britain', Glasgow: 'Great Britain', Edimburgo: 'Great Britain',
  Cardiff: 'Great Britain', Newcastle: 'Great Britain', Leicester: 'Great Britain',
  // Ucrânia
  Kiev: 'Ukraine', Kharkiv: 'Ukraine', Odessa: 'Ukraine', Dnipro: 'Ukraine',
  Donetsk: 'Ukraine', Lviv: 'Ukraine', Zaporizhzhia: 'Ukraine', Rivne: 'Ukraine',
  // Bielorrússia
  Minsk: 'Belarus',
  // Lituânia
  Vílnius: 'Lithuania', Kaunas: 'Lithuania', Klaipėda: 'Lithuania',
  Panevėžys: 'Lithuania',
  // Letónia
  Riga: 'Latvia', Daugavpils: 'Latvia', Jelgava: 'Latvia',
  // Estónia
  Tallinn: 'Estonia', Tartu: 'Estonia',
  // Israel
  'Tel Aviv': 'Israel', Jerusalém: 'Israel', Haifa: 'Israel', 'Beer-Sheva': 'Israel',
  // Montenegro
  Podgorica: 'Montenegro',
  // Bósnia
  Sarajevo: 'Bosnia', Banja: 'Bosnia',
  // Macedónia do Norte
  Skopje: 'North Macedonia',
  // Albânia
  Tirana: 'Albania',
  // Kosovo
  Pristina: 'Kosovo',
  // Bulgária
  Sófia: 'Bulgaria', Plovdiv: 'Bulgaria', Varna: 'Bulgaria',
  // Moldávia
  Chisinau: 'Moldova',
  // Georgia
  Tbilisi: 'Georgia',
  // Arménia
  Yerevan: 'Armenia',
  // Azerbaijão
  Baku: 'Azerbaijan',
  // Cazaquistão
  Almaty: 'Kazakhstan', Astana: 'Kazakhstan',
  // Chipre
  Nicósia: 'Cyprus', Limassol: 'Cyprus',
  // Malta
  Valeta: 'Malta',
  // Luxemburgo
  Luxemburgo: 'Luxembourg',
  // Andorra
  'Andorra la Vella': 'Andorra',
  // Mónaco
  Mónaco: 'Monaco',
  // Liechtenstein
  Vaduz: 'Liechtenstein',
  // Fora da Europa (manter alguns úteis)
  'Rio de Janeiro': 'Brazil', 'São Paulo': 'Brazil',
  Riyadh: 'Saudi Arabia', Dubai: 'UAE', Miami: 'USA', 'Nova Iorque': 'USA',
};



// ─── LIGAS / DIVISÕES PRÉ-CARREGADAS ─────────────────────────────────────────
const LEAGUE_DIVISIONS_BY_COUNTRY = {
  portugal: ['Liga Betclic','Proliga','CN1','CN2','Taça Nacional Séniores','Distritais / Associações','Other / Custom League'],
  spain: ['Liga ACB / Liga Endesa','Primera FEB','Segunda FEB','Tercera FEB','Liga EBA','1ª División Nacional','Regional Leagues Spain','Other / Custom League'],
  france: ['Pro A (Betclic Élite)','Pro B','Nationale Masculine 1 (NM1)','Nationale Masculine 2 (NM2)','Nationale Masculine 3 (NM3)','Régionale','Other / Custom League'],
  germany: ['Basketball Bundesliga (BBL)','ProA','ProB','1. Regionalliga','2. Regionalliga','Oberliga','Landesliga','Bezirksliga / Kreisliga','Other / Custom League'],
  italy: ['Lega Basket Serie A','Serie A2 Ovest','Serie A2 Est','Serie B Nazionale','Serie C','Other / Custom League'],
  greece: ['Basket League (A1)','A2 Ethniki','A3 Ethniki','Other / Custom League'],
  turkey: ['BSL (Basketbol Süper Ligi)','TBL (Türkiye Basketbol Ligi)','TKBL','Other / Custom League'],
  russia: ['VTB United League','Superleague 1','Superleague 2','Other / Custom League'],
  poland: ['Energa Basket Liga','1. Liga','2. Liga','Other / Custom League'],
  'czech republic': ['NBL (Národní basketbalová liga)','1. liga','Other / Custom League'],
  hungary: ['Nemzeti Bajnokság I/A','Nemzeti Bajnokság I/B','Other / Custom League'],
  romania: ['Superliga Națională','Liga Națională','Divizia A','Other / Custom League'],
  serbia: ['KLS (Košarkaška liga Srbije)','KLS 2','Other / Custom League'],
  croatia: ['HT Premijer liga','1. HRL','Other / Custom League'],
  slovenia: ['Liga Nova KBM','2. SKL','Other / Custom League'],
  slovakia: ['Slovenská basketbalová liga','1. liga SBZ','Other / Custom League'],
  austria: ['Admiral Basketball Superliga','2. Bundesliga Austria','Other / Custom League'],
  switzerland: ['SB League','Regio League','Other / Custom League'],
  sweden: ['Basketligan','Allsvenskan','Division 1','Other / Custom League'],
  norway: ['BLNO (Basketligaen)','1. divisjon','Other / Custom League'],
  denmark: ['Basketligaen Danmark','1. division','Other / Custom League'],
  finland: ['Korisliiga','1. divisioona','Other / Custom League'],
  iceland: ['Körfuboltaliga','Other / Custom League'],
  ireland: ['Super League Ireland','National League Division 1 Ireland','National League Division 2 Ireland','Basketball Ireland Development League','Other / Custom League'],
  'great britain': ['BBL (British Basketball League)','NBL Division 1','NBL Division 2','Other / Custom League'],
  ukraine: ['Ukrainian Basketball SuperLeague','Ukrainian Higher League','Ukrainian First League','Other / Custom League'],
  belarus: ['Premier League Belarus Basketball','Other / Custom League'],
  lithuania: ['LKL (Lietuvos krepšinio lyga)','LKL 2','NKL','Other / Custom League'],
  latvia: ['LBL (Latvijas Basketbola līga)','1. līga','Other / Custom League'],
  estonia: ['Eesti-Läti Korvpalliliiga','Meistriliiga','Other / Custom League'],
  israel: ['BSL Israel','Liga Alef','Other / Custom League'],
  netherlands: ['DBL (Dutch Basketball League)','Eredivisie','Other / Custom League'],
  belgium: ['EuroMillions Basketball League','Proximus League','Other / Custom League'],
  bulgaria: ['NBL Bulgaria','A-PFG','Other / Custom League'],
  bosnia: ['Premijer liga BiH','Liga 1 BiH','Other / Custom League'],
  serbia: ['KLS','KLS 2','Other / Custom League'],
  'north macedonia': ['First League of North Macedonia','Other / Custom League'],
  albania: ['Kategoria Superiore Albania','Other / Custom League'],
  kosovo: ['Kosovo Basketball League','Other / Custom League'],
  montenegro: ['BSCG Liga','Other / Custom League'],
  moldova: ['Divizia Națională Moldova','Other / Custom League'],
  georgia: ['Ligა (Superliga Georgia)','Other / Custom League'],
  armenia: ['Armenian Basketball League','Other / Custom League'],
  azerbaijan: ['Azerbaijan Basketball League','Other / Custom League'],
  kazakhstan: ['National Basketball League Kazakhstan','Other / Custom League'],
  cyprus: ['First Division Cyprus Basketball','Other / Custom League'],
  malta: ['Malta Basketball Association League','Other / Custom League'],
};

const ALL_LEAGUE_DIVISIONS = Array.from(
  new Set(Object.values(LEAGUE_DIVISIONS_BY_COUNTRY).flat())
);

const COUNTRY_TO_LEAGUE_KEY = {
  // Portugal
  pt: 'portugal', portugal: 'portugal',
  // Espanha
  es: 'spain', spain: 'spain', espanha: 'spain',
  // França
  fr: 'france', france: 'france', franca: 'france', 'franca': 'france',
  // Alemanha
  de: 'germany', germany: 'germany', alemanha: 'germany',
  // Itália
  it: 'italy', italy: 'italy', italia: 'italy',
  // Grécia
  gr: 'greece', greece: 'greece', grecia: 'greece',
  // Turquia
  tr: 'turkey', turkey: 'turkey', turquia: 'turkey',
  // Rússia
  ru: 'russia', russia: 'russia', russia: 'russia',
  // Polónia
  pl: 'poland', poland: 'poland', polonia: 'poland',
  // República Checa
  cz: 'czech republic', 'czech republic': 'czech republic', 'republica checa': 'czech republic',
  // Hungria
  hu: 'hungary', hungary: 'hungary', hungria: 'hungary',
  // Roménia
  ro: 'romania', romania: 'romania', romenia: 'romania',
  // Sérvia
  rs: 'serbia', serbia: 'serbia', servia: 'serbia',
  // Croácia
  hr: 'croatia', croatia: 'croatia', croacia: 'croatia',
  // Eslovénia
  si: 'slovenia', slovenia: 'slovenia', eslovenia: 'slovenia',
  // Eslováquia
  sk: 'slovakia', slovakia: 'slovakia', eslovaquia: 'slovakia',
  // Áustria
  at: 'austria', austria: 'austria',
  // Suíça
  ch: 'switzerland', switzerland: 'switzerland', suica: 'switzerland',
  // Suécia
  se: 'sweden', sweden: 'sweden', suecia: 'sweden',
  // Noruega
  no: 'norway', norway: 'norway', noruega: 'norway',
  // Dinamarca
  dk: 'denmark', denmark: 'denmark', dinamarca: 'denmark',
  // Finlândia
  fi: 'finland', finland: 'finland', finlandia: 'finland',
  // Islândia
  is: 'iceland', iceland: 'iceland', islandia: 'iceland',
  // Irlanda
  ie: 'ireland', ireland: 'ireland', irlanda: 'ireland',
  // Reino Unido
  gb: 'great britain', 'great britain': 'great britain', uk: 'great britain',
  'reino unido': 'great britain', inglaterra: 'great britain',
  // Ucrânia
  ua: 'ukraine', ukraine: 'ukraine', ucrania: 'ukraine',
  // Bielorrússia
  by: 'belarus', belarus: 'belarus', bielorrussia: 'belarus',
  // Lituânia
  lt: 'lithuania', lithuania: 'lithuania', lituania: 'lithuania',
  // Letónia
  lv: 'latvia', latvia: 'latvia', letonia: 'latvia',
  // Estónia
  ee: 'estonia', estonia: 'estonia',
  // Israel
  il: 'israel', israel: 'israel',
  // Países Baixos
  nl: 'netherlands', netherlands: 'netherlands', 'paises baixos': 'netherlands',
  // Bélgica
  be: 'belgium', belgium: 'belgium', belgica: 'belgium',
  // Bulgária
  bg: 'bulgaria', bulgaria: 'bulgaria',
  // Bósnia
  ba: 'bosnia', 'bosnia and herzegovina': 'bosnia', bosnia: 'bosnia', bosnia: 'bosnia',
  // Macedónia
  mk: 'north macedonia', 'north macedonia': 'north macedonia',
  // Albânia
  al: 'albania', albania: 'albania',
  // Kosovo
  xk: 'kosovo', kosovo: 'kosovo',
  // Montenegro
  me: 'montenegro', montenegro: 'montenegro',
  // Moldávia
  md: 'moldova', moldova: 'moldova', moldavia: 'moldova',
  // Georgia
  ge: 'georgia', georgia: 'georgia',
  // Arménia
  am: 'armenia', armenia: 'armenia',
  // Azerbaijão
  az: 'azerbaijan', azerbaijan: 'azerbaijan',
  // Cazaquistão
  kz: 'kazakhstan', kazakhstan: 'kazakhstan',
  // Chipre
  cy: 'cyprus', cyprus: 'cyprus', chipre: 'cyprus',
  // Malta
  mt: 'malta', malta: 'malta',
};

function getLeagueDivisionsForCountry(country = '') {
  const key = normalizeText(country);
  if (!key) return ALL_LEAGUE_DIVISIONS;
  const mappedKey = COUNTRY_TO_LEAGUE_KEY[key] || key;
  return LEAGUE_DIVISIONS_BY_COUNTRY[mappedKey] || ['Other / Custom League'];
}



const POSITION_OPTIONS = [
  'Point Guard',
  'Shooting Guard',
  'Combo Guard',
  'Small Forward',
  'Power Forward',
  'Center',
  'Guard',
  'Forward',
  'Big',
  'EU Passport',
  'Import Player',
  'Shooter',
  'Defender',
  'Other',
];

const INITIAL_PIPELINE_CLUBS = [
  { id: 'pipe-peniscola-bc', nome: 'Peniscola BC', country: 'Spain', cidade: '', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-academica', nome: 'Académica', country: 'Portugal', cidade: 'Coimbra', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-paco-de-arcos', nome: 'Paço de Arcos', country: 'Portugal', cidade: 'Paço de Arcos', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-chiemgau-panthers-1', nome: 'Chiemgau Panthers', country: 'Germany', cidade: '', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-aba', nome: 'ABA', country: '', cidade: '', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-flexachem-killorglin', nome: 'Flexachem Killorglin', country: 'Ireland', cidade: 'Killorglin', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-chiemgau-panthers-2', nome: 'Chiemgau Panthers', country: 'Germany', cidade: '', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-scalipus', nome: 'Scalipus', country: 'Portugal', cidade: '', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-basket-almada-clube', nome: 'Basket Almada Clube', country: 'Portugal', cidade: 'Almada', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-abc-rivne', nome: 'ABC Rivne', country: 'Ukraine', cidade: 'Rivne', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
  { id: 'pipe-sampaense', nome: 'Sampaense', country: 'Portugal', cidade: 'São Paio de Gramaços', division: '', lookingFor: '', reviewingPlayers: [], archived: false },
];

const COUNTRY_CODES = {
  // Portugal
  portugal: 'PT',
  // Espanha
  espanha: 'ES', spain: 'ES',
  // França
  franca: 'FR', france: 'FR',
  // Alemanha
  alemanha: 'DE', germany: 'DE',
  // Itália
  italia: 'IT', italy: 'IT',
  // Países Baixos
  'paises baixos': 'NL', netherlands: 'NL',
  // Bélgica
  belgica: 'BE', belgium: 'BE',
  // Grécia
  grecia: 'GR', greece: 'GR',
  // Turquia
  turquia: 'TR', turkey: 'TR',
  // Rússia
  russia: 'RU',
  // Polónia
  polonia: 'PL', poland: 'PL',
  // República Checa
  'republica checa': 'CZ', 'czech republic': 'CZ', czechia: 'CZ',
  // Hungria
  hungria: 'HU', hungary: 'HU',
  // Roménia
  romenia: 'RO', romania: 'RO',
  // Sérvia
  servia: 'RS', serbia: 'RS',
  // Croácia
  croacia: 'HR', croatia: 'HR',
  // Eslovénia
  eslovenia: 'SI', slovenia: 'SI',
  // Eslováquia
  eslovaquia: 'SK', slovakia: 'SK',
  // Áustria
  austria: 'AT',
  // Suíça
  suica: 'CH', switzerland: 'CH',
  // Suécia
  suecia: 'SE', sweden: 'SE',
  // Noruega
  noruega: 'NO', norway: 'NO',
  // Dinamarca
  dinamarca: 'DK', denmark: 'DK',
  // Finlândia
  finlandia: 'FI', finland: 'FI',
  // Islândia
  islandia: 'IS', iceland: 'IS',
  // Irlanda
  irlanda: 'IE', ireland: 'IE',
  // Reino Unido
  inglaterra: 'GB', 'reino unido': 'GB', 'united kingdom': 'GB', uk: 'GB', 'great britain': 'GB',
  // Ucrânia
  ucrania: 'UA', ukraine: 'UA',
  // Bielorrússia
  bielorrussia: 'BY', belarus: 'BY',
  // Lituânia
  lituania: 'LT', lithuania: 'LT',
  // Letónia
  letonia: 'LV', latvia: 'LV',
  // Estónia
  estonia: 'EE',
  // Israel
  israel: 'IL',
  // Bulgária
  bulgaria: 'BG',
  // Bósnia
  bosnia: 'BA', 'bosnia e herzegovina': 'BA', 'bosnia and herzegovina': 'BA',
  // Macedónia do Norte
  'macedonia do norte': 'MK', 'north macedonia': 'MK',
  // Albânia
  albania: 'AL',
  // Kosovo
  kosovo: 'XK',
  // Montenegro
  montenegro: 'ME',
  // Moldávia
  moldavia: 'MD', moldova: 'MD',
  // Georgia
  georgia: 'GE',
  // Arménia
  armenia: 'AM',
  // Azerbaijão
  azerbaijao: 'AZ', azerbaijan: 'AZ',
  // Cazaquistão
  cazaquistao: 'KZ', kazakhstan: 'KZ',
  // Chipre
  chipre: 'CY', cyprus: 'CY',
  // Malta
  malta: 'MT',
  // Luxemburgo
  luxemburgo: 'LU', luxembourg: 'LU',
  // Andorra
  andorra: 'AD',
  // Mónaco
  monaco: 'MC',
  // Liechtenstein
  liechtenstein: 'LI',
  // Fora da Europa
  brasil: 'BR', brazil: 'BR',
  'arabia saudita': 'SA', 'saudi arabia': 'SA',
  eua: 'US', 'estados unidos': 'US', 'united states': 'US', usa: 'US',
  'emirados arabes unidos': 'AE', 'united arab emirates': 'AE', uae: 'AE',
};

function getCountryCode(country = '') {
  const raw = country.toString().trim();
  if (/^[A-Za-z]{2}$/.test(raw)) return raw.toUpperCase();
  return COUNTRY_CODES[normalizeText(raw)] || raw.slice(0, 2).toUpperCase();
}

function getCountryForCity(cidade = '') {
  const clean = normalizeText(cidade);
  const alias = CITY_ALIASES[clean];
  if (alias && CITY_COUNTRIES[alias])
    return getCountryCode(CITY_COUNTRIES[alias]);
  const exact = Object.keys(CITY_COUNTRIES).find(
    (c) => normalizeText(c) === clean
  );
  return exact ? getCountryCode(CITY_COUNTRIES[exact]) : '';
}

function getCachedCityCoords(cidade, pais = '') {
  const clean = normalizeText(cidade);
  const alias = CITY_ALIASES[clean];
  if (alias && CITY_COORDS[alias])
    return { cidade: alias, ...CITY_COORDS[alias] };
  const exact = Object.keys(CITY_COORDS).find(
    (c) => normalizeText(c) === clean
  );
  if (exact) return { cidade: exact, ...CITY_COORDS[exact] };
  return null;
}

async function resolveCityCoords(cidade, pais = '') {
  const cached = getCachedCityCoords(cidade, pais);
  if (cached) return cached;

  const query = encodeURIComponent([cidade, pais].filter(Boolean).join(', '));
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=1&q=${query}`
    );
    const data = await res.json();
    if (data?.[0]) {
      const coords = {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
      return {
        cidade: data[0].name || cidade,
        pais: data[0].address?.country || pais || '',
        ...coords,
      };
    }
  } catch {}
  return null;
}

function getPlayerCoords(p) {
  if (typeof p.lat === 'number' && typeof p.lng === 'number')
    return { lat: p.lat, lng: p.lng };
  return getCachedCityCoords(p.cidade, p.pais);
}

const DEMO_PLAYERS = [
  {
    id: 1,
    nome: 'Carlos Mendes',
    clube: 'SL Benfica Basketball',
    cidade: 'Lisboa',
    pais: 'Portugal',
    valor: 85000,
    foto: null,
  },
  {
    id: 2,
    nome: 'João Silva',
    clube: 'Real Madrid Baloncesto',
    cidade: 'Madrid',
    pais: 'Espanha',
    valor: 320000,
    foto: null,
  },
  {
    id: 3,
    nome: 'Tomás Ferreira',
    clube: 'FC Porto Basket',
    cidade: 'Porto',
    pais: 'Portugal',
    valor: 65000,
    foto: null,
  },
  {
    id: 4,
    nome: 'André Gomes Jr.',
    clube: 'London Lions',
    cidade: 'Londres',
    pais: 'Inglaterra',
    valor: 210000,
    foto: null,
  },
  {
    id: 5,
    nome: 'Rui Pinto',
    clube: 'Paris Basketball',
    cidade: 'Paris',
    pais: 'França',
    valor: 175000,
    foto: null,
  },
  {
    id: 6,
    nome: 'Miguel Costa',
    clube: 'ALBA Berlin',
    cidade: 'Berlim',
    pais: 'Alemanha',
    valor: 98000,
    foto: null,
  },
  {
    id: 7,
    nome: 'Diogo Nunes',
    clube: 'Flamengo Basquete',
    cidade: 'Rio de Janeiro',
    pais: 'Brasil',
    valor: 42000,
    foto: null,
  },
  {
    id: 8,
    nome: 'Fábio Alves',
    clube: 'Al-Hilal Basketball',
    cidade: 'Riyadh',
    pais: 'Arábia Saudita',
    valor: 410000,
    foto: null,
  },
  {
    id: 9,
    nome: 'Luís Baptista',
    clube: 'Miami Heat',
    cidade: 'Miami',
    pais: 'EUA',
    valor: 850000,
    foto: null,
  },
  {
    id: 10,
    nome: 'Pedro Rodrigues',
    clube: 'FC Barcelona Bàsquet',
    cidade: 'Barcelona',
    pais: 'Espanha',
    valor: 295000,
    foto: null,
  },
  {
    id: 11,
    nome: 'Nuno Santos',
    clube: 'New York Knicks',
    cidade: 'Nova Iorque',
    pais: 'EUA',
    valor: 1200000,
    foto: null,
  },
  {
    id: 12,
    nome: 'Bruno Tavares',
    clube: 'Olimpia Milano',
    cidade: 'Milão',
    pais: 'Itália',
    valor: 155000,
    foto: null,
  },
];

const DEMO_ROSTER = [
  {
    id: 'ath-1',
    nome: 'Norman Domingos',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=NS72yHp8Tbg&pp=ygUPTm9ybWFuIERvbWluZ29z',
  },
  {
    id: 'ath-2',
    nome: 'Hakeem Wilson',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=XoH_A1FvsCI&t=2s&pp=ygUNSGFrZWVtIFdpbHNvbtIHCQkECwGHKiGM7w%3D%3D',
  },
  {
    id: 'ath-3',
    nome: 'Exauce Kitambo',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=bq71g1TxBO8&pp=ygUORXhhdWNlIEtpdGFtYm8%3D',
  },
  {
    id: 'ath-4',
    nome: 'Charles Tripp',
    posicao: 'Small Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=JJdpawXD78g&pp=ygUYQ2hhcmxlcyBUcmlwcCBiYXNrZXRiYWxs',
  },
  {
    id: 'ath-5',
    nome: 'Christian Simmons',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=NCUR6ut7qfQ&t=1s&pp=ygURQ2hyaXN0aWFuIFNpbW1vbnM%3D',
  },
  {
    id: 'ath-6',
    nome: 'Jordan Doss',
    posicao: 'Small Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=5M2xZy7sQ0k&t=17s&pp=ygULSm9yZGFuIERvc3M%3D',
  },
  {
    id: 'ath-7',
    nome: 'Vinicius Ruiz',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=WBNYq6kwwYI&pp=ygUNVmluaWNpdXMgUnVpeg%3D%3D',
  },
  {
    id: 'ath-8',
    nome: 'Alex Cunningham',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=QtvGw6AhjWg&t=7s&pp=ygUPQWxleCBDdW5uaW5naGFt',
  },
  { id: 'ath-9', nome: 'Rui Arlindo Martins', posicao: 'Center', foto: null },
  {
    id: 'ath-10',
    nome: 'Dijarn Watters',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=1qEoICgxfTE&pp=ygUORGlqYXJuIFdhdHRlcnM%3D',
  },
  { id: 'ath-11', nome: 'Mbaye Ndong', posicao: 'Center', foto: null },
  {
    id: 'ath-12',
    nome: 'Aquil Stewart',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=kjdiu17GTKM&pp=ygUNQXF1aWwgU3Rld2FydA%3D%3D',
  },
  {
    id: 'ath-13',
    nome: 'DeSean Green',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=1oBG8Oh_KjM&t=19s&pp=ygUMRGVTZWFuIEdyZWVu',
  },
  { id: 'ath-14', nome: 'Andrii Butko', posicao: 'Shooting Guard', foto: null },
  {
    id: 'ath-15',
    nome: 'A.J. Pacher',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=Ognt8HJn6AE&pp=ygULQS5KLiBQYWNoZXI%3D',
  },
  {
    id: 'ath-16',
    nome: 'Shawn Summers',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=bBLfLcmG0zQ&t=12s&pp=ygUNU2hhd24gU3VtbWVycw%3D%3D',
  },
  {
    id: 'ath-17',
    nome: 'Antoine Dauphoud',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=CWmW6BzGp9w&t=1s&pp=ygUQQW50b2luZSBEYXVwaG91ZA%3D%3D',
  },
  {
    id: 'ath-18',
    nome: 'António Dinis',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=uIHqCFlFScI&pp=ygUOQW50w7NuaW8gRGluaXPSBwkJBAsBhyohjO8%3D',
  },
  {
    id: 'ath-19',
    nome: 'Malik Hunt',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=Ju-1pkw5Cus&pp=ygUKTWFsaWsgSHVudNIHCQkECwGHKiGM7w%3D%3D',
  },
  { id: 'ath-20', nome: 'Alberto Jorge', posicao: 'Center', foto: null },
  {
    id: 'ath-21',
    nome: 'Dylan Spriggins',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=Ubs6EhaoOSk&t=99s&pp=ygUPRHlsYW4gU3ByaWdnaW5z',
  },
  {
    id: 'ath-22',
    nome: 'Javion May',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=EmWr4kh3t6o&t=6s&pp=ygUKSmF2aW9uIE1heQ%3D%3D',
  },
  {
    id: 'ath-23',
    nome: 'Basir Momeni',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=-8GFvEpDGbY&pp=ygUMQmFzaXIgTW9tZW5p',
  },
  {
    id: 'ath-24',
    nome: 'Stefan Stevanovic',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=7Ns58wYigMk&t=24s&pp=ygURU3RlZmFuIFN0ZXZhbm92aWM%3D',
  },
  { id: 'ath-25', nome: 'Victor Revenga', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-26',
    nome: 'Tyjhai Byers',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=acdIXqwA7T4&t=19s&pp=ygUMVHlqaGFpIEJ5ZXJz',
  },
  {
    id: 'ath-27',
    nome: 'Amore Smith',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=-CAkI2MaBpQ&pp=ygULQW1vcmUgU21pdGjSBwkJBAsBhyohjO8%3D',
  },
  {
    id: 'ath-28',
    nome: 'Jackson Reid',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=AiSdGXsT66s&t=16s&pp=ygUMSmFja3NvbiBSZWlk0gcJCQQLAYcqIYzv',
  },
  {
    id: 'ath-29',
    nome: 'Jamie Miller',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=i6Ngrch5dYA&pp=ygUWSmFtaWUgc2V2ZXIgYmFza2V0YmFsbA%3D%3D',
  },
  {
    id: 'ath-30',
    nome: 'Keith Warren',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=Tekbn_NJdTU&t=64s&pp=ygUWS2VpdGggV2FycmVuIGJhc2tldGFsbA%3D%3D',
  },
  {
    id: 'ath-31',
    nome: 'Nebojša Smiljanić',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=eIEfT-BZp8Y&pp=ygUTTmVib2rFoWEgU21pbGphbmnEhw%3D%3D',
  },
  {
    id: 'ath-32',
    nome: 'Lamar Lovelace',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=nXz4RqqV91Y&t=117s&pp=ygUOTGFtYXIgTG92ZWxhY2U%3D',
  },
  {
    id: 'ath-33',
    nome: 'Vladimir Manastyrly',
    posicao: 'Small Forward',
    foto: null,
  },
  {
    id: 'ath-34',
    nome: 'Ofure Ujadughele',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=TtTqib3CfiY&t=9s&pp=ygUQT2Z1cmUgVWphZHVnaGVsZQ%3D%3D',
  },
  {
    id: 'ath-35',
    nome: 'Miljan Popadic',
    posicao: 'Small Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=JxTAge7AMpo&t=7s&pp=ygUOTWlsamFuIFBvcGFkaWPSBwkJBAsBhyohjO8%3D',
  },
  {
    id: 'ath-36',
    nome: 'Xavier Newson',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=BSdNy0VW-MM&pp=ygUNWGF2aWVyIE5ld3Nvbg%3D%3D',
  },
  { id: 'ath-37', nome: 'João Pedro', posicao: 'Power Forward', foto: null },
  {
    id: 'ath-38',
    nome: 'Dominykas Šimonis',
    posicao: 'Shooting Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=fNxKomtqruo&t=13s&pp=ygUSRG9taW55a2FzIMWgaW1vbmlz',
  },
  { id: 'ath-39', nome: 'Richard Wilson', posicao: '', foto: null },
  {
    id: 'ath-40',
    nome: 'Brandon Adelman',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=pAhZGzAXmGA&t=16s&pp=ygUPQnJhbmRvbiBBZGVsbWFu',
  },
  {
    id: 'ath-41',
    nome: 'Paul Johnson',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=oVNGWrXAt7U&t=5s&pp=ygUWUGF1bCBKb2huc29uIGJhc2tldGJsbA%3D%3D',
  },
  {
    id: 'ath-42',
    nome: 'Aleksej Ilicic',
    posicao: 'Shooting Guard',
    foto: null,
    highlights: 'https://www.youtube.com/watch?v=_U8O6607kGY',
  },
  {
    id: 'ath-43',
    nome: 'Valdelicio Joaquim',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=3ozMW76agX0&pp=ygUSVmFsZGVsaWNpbyBKb2FxdWlt',
  },
  {
    id: 'ath-44',
    nome: 'Mubashar Ali',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=3DsUt85gFw4&pp=ygUMTXViYXNoYXIgQWxp',
  },
  {
    id: 'ath-45',
    nome: 'Chol Marial',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=OcnRTMsFq4g&pp=ygULQ2hvbCBNYXJpYWw%3D',
  },
  {
    id: 'ath-46',
    nome: 'Emmanuel Izunabor Chizoba',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=FNI2yfvInQY&pp=ygUZRW1tYW51ZWwgSXp1bmFib3IgQ2hpem9iYQ%3D%3D',
  },
  {
    id: 'ath-47',
    nome: 'Michael Eric',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=jLFeIWC5ZyU&pp=ygUMbWljaGFlbCBlcmlj',
  },
  {
    id: 'ath-48',
    nome: 'Abel Baptista',
    posicao: 'Shooting Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=1aqMNKA1Lus&pp=ygUNQWJlbCBCYXB0aXN0YQ%3D%3D',
  },
  {
    id: 'ath-49',
    nome: 'Noé Botuli',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=UMFUuE3CbG8&pp=ygUWTm_DqSBCb3R1bGkgYmFza2V0YmFsbA%3D%3D',
  },
  {
    id: 'ath-50',
    nome: 'Patrick Lanipekun',
    posicao: 'Shooting Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=qdSWlpM-mvc&pp=ygURUGF0cmljayBMYW5pcGVrdW4%3D',
  },
  { id: 'ath-51', nome: 'Pedro Silva', posicao: 'Shooting Guard', foto: null },
  { id: 'ath-52', nome: 'Zane de Souza', posicao: 'Point Guard', foto: null },
  { id: 'ath-53', nome: 'Eric Pedro', posicao: 'Center', foto: null },
  { id: 'ath-54', nome: 'Pierre Kouakou', posicao: 'Center', foto: null },
  {
    id: 'ath-55',
    nome: 'Treshawn Gause',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=nGwEjWCICZo&pp=ygUOVHJlc2hhd24gR2F1c2U%3D',
  },
  {
    id: 'ath-56',
    nome: 'Anthony Moe',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=SQAp8xmp688&t=17s&pp=ygULQW50aG9ueSBNb2U%3D',
  },
  {
    id: 'ath-57',
    nome: 'Isaiah Willis',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=3XWlG23qJJs&pp=ygUNSXNhaWFoIFdpbGxpcw%3D%3D',
  },
  { id: 'ath-58', nome: 'Bamba Cissé', posicao: 'Small Forward', foto: null },
  {
    id: 'ath-59',
    nome: 'Custódio da Cruz Fernando Germano',
    posicao: 'Point Guard',
    foto: null,
  },
  {
    id: 'ath-60',
    nome: 'Daniel Lucas Da Costa Lubambuka',
    posicao: 'Small Forward',
    foto: null,
  },
  {
    id: 'ath-61',
    nome: 'Jervae Robinson',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=w5Gtry_CeoI&t=56s&pp=ygUPSmVydmFlIFJvYmluc29u',
  },
  { id: 'ath-62', nome: 'Jaheim Lewis', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-63',
    nome: 'Zekiah Owens',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=MdmfNR1sYas&t=3s&pp=ygUMWmVraWFoIE93ZW5z0gcJCQQLAYcqIYzv',
  },
  {
    id: 'ath-64',
    nome: 'Amoni Clarke',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=pUnznPa79mY&t=1s&pp=ygUMQW1vbmkgQ2xhcmtl',
  },
  { id: 'ath-65', nome: 'Helder Semedo', posicao: 'Small Forward', foto: null },
  {
    id: 'ath-66',
    nome: 'NaZea Fowlks',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=3TJThB_lcuE&pp=ygUMTmFaZWEgRm93bGtz0gcJCQQLAYcqIYzv',
  },
  {
    id: 'ath-67',
    nome: 'Lamarqus Merchant Jr.',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=NmOb6IijI6Q&pp=ygUVTGFtYXJxdXMgTWVyY2hhbnQgSnIu',
  },
  { id: 'ath-68', nome: 'Omarion Jett', posicao: 'Point Guard', foto: null },
  {
    id: 'ath-69',
    nome: 'Da’kquan Davis',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=Q0HXKNjSIxI&pp=ygUQRGHigJlrcXVhbiBEYXZpcw%3D%3D',
  },
  {
    id: 'ath-70',
    nome: 'Keysean Faulkner-Smith',
    posicao: 'Center',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=I_KZt6t8HQ8&pp=ygUWS2V5c2VhbiBGYXVsa25lci1TbWl0aA%3D%3D',
  },
  {
    id: 'ath-71',
    nome: 'Keivonte Watts',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=Pk_wHNyC09c&t=10s&pp=ygUOS2Vpdm9udGUgV2F0dHM%3D',
  },
  {
    id: 'ath-72',
    nome: 'Troy Norris',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=oRrZP6c3OaU&pp=ygULVHJveSBOb3JyaXM%3D',
  },
  {
    id: 'ath-73',
    nome: 'Pat McLachlan',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=jtK7nRel35c&pp=ygUNUGF0IE1jTGFjaGxhbg%3D%3D',
  },
  {
    id: 'ath-74',
    nome: 'André Afonso',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=U1TvTtbWhWQ&t=3s&pp=ygUNQW5kcsOpIEFmb25zbw%3D%3D',
  },
  { id: 'ath-75', nome: 'Afonso Ruas', posicao: 'Shooting Guard', foto: null },
  {
    id: 'ath-76',
    nome: 'Ahmad Young',
    posicao: 'Shooting Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=G0umN86IWy8&pp=ygULQWhtYWQgWW91bmc%3D',
  },
  {
    id: 'ath-77',
    nome: 'Nicolas Dierynck',
    posicao: 'Shooting Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=CKWlZiaAANM&pp=ygUQTmljb2xhcyBEaWVyeW5jaw%3D%3D',
  },
  {
    id: 'ath-78',
    nome: 'Yusuf Mohamed',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=mAwTGINSYqQ&pp=ygUNWXVzdWYgTW9oYW1lZA%3D%3D',
  },
  {
    id: 'ath-79',
    nome: 'Afonso Guedes',
    posicao: 'Shooting Guard',
    foto: null,
  },
  {
    id: 'ath-80',
    nome: 'Jared Franklin',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=e2jkiPNNTMk&t=1s&pp=ygUOSmFyZWQgRnJhbmtsaW4%3D',
  },
  {
    id: 'ath-81',
    nome: 'TJ Doman',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=lYyIVCrVzQw&pp=ygUIVEogRG9tYW4%3D',
  },
  {
    id: 'ath-82',
    nome: 'Cooper Dewit',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=flb6A3fZo4I&pp=ygUMQ29vcGVyIERld2l0',
  },
];

const DEMO_ELITE = [
  {
    id: 'eli-1',
    nome: 'Alex Cunningham',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=QtvGw6AhjWg&t=7s&pp=ygUPQWxleCBDdW5uaW5naGFt',
  },
  {
    id: 'eli-2',
    nome: 'Cooper Dewit',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=flb6A3fZo4I&pp=ygUMQ29vcGVyIERld2l0',
  },
  {
    id: 'eli-3',
    nome: 'Jackson Reid',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=AiSdGXsT66s&t=16s&pp=ygUMSmFja3NvbiBSZWlk0gcJCQQLAYcqIYzv',
  },
  {
    id: 'eli-4',
    nome: 'Jared Franklin',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=e2jkiPNNTMk&t=1s&pp=ygUOSmFyZWQgRnJhbmtsaW4%3D',
  },
  {
    id: 'eli-5',
    nome: 'TJ Doman',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=lYyIVCrVzQw&pp=ygUIVEogRG9tYW4%3D',
  },
  {
    id: 'eli-6',
    nome: 'Treshawn Gause',
    posicao: 'Point Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=nGwEjWCICZo&pp=ygUOVHJlc2hhd24gR2F1c2U%3D',
  },
  {
    id: 'eli-7',
    nome: 'Yusuf Mohamed',
    posicao: 'Power Forward',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=mAwTGINSYqQ&pp=ygUNWXVzdWYgTW9oYW1lZA%3D%3D',
  },
  {
    id: 'eli-8',
    nome: 'Juwan White',
    posicao: 'Combo Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=wkr4zmpK7xE&pp=ygULSnV3YW4gV2hpdGU%3D',
  },
  {
    id: 'eli-9',
    nome: 'Dshun Edwards',
    posicao: 'Combo Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=kXVSD_pPs5I&pp=ygUNRHNodW4gRWR3YXJkc9IHCQkECwGHKiGM7w%3D%3D',
  },
  {
    id: 'eli-10',
    nome: 'Cameron Walker',
    posicao: 'Combo Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=T-qcvAHY5x8&t=1s&pp=ygUZQ2FtZXJvbiBXYWxrZXIgYmFza2V0YmFsbA%3D%3D',
  },
  {
    id: 'eli-11',
    nome: 'Monty Edwards',
    posicao: 'Combo Guard',
    foto: null,
    highlights:
      'https://www.youtube.com/watch?v=CcWcZH9u1n8&pp=ygUYTW9udHkgRWR3YXJkcyBiYXNrZXRiYWxs',
  },
];

function mergeRosterWithDefaults(savedRoster = []) {
  const saved = Array.isArray(savedRoster) ? savedRoster : [];
  const savedByName = new Map(saved.map((a) => [normalizeText(a.nome), a]));

  const mergedDefaults = DEMO_ROSTER.map((a) => {
    const existing = savedByName.get(normalizeText(a.nome));
    if (!existing) return a;
    return {
      ...a,
      ...existing,
      nome: existing.nome || a.nome,
      posicao: existing.posicao || a.posicao,
      highlights: existing.highlights || a.highlights || '',
    };
  });

  const extraSaved = saved.filter(
    (a) =>
      !DEMO_ROSTER.some((d) => normalizeText(d.nome) === normalizeText(a.nome))
  );

  return [...mergedDefaults, ...extraSaved];
}

const sortNameKey = (value = '') =>
  value
    .toString()
    .replace(/\u00A0/g, ' ')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const sortByName = (arr = []) =>
  [...arr].sort((a, b) =>
    sortNameKey(a?.nome || '').localeCompare(sortNameKey(b?.nome || ''), 'pt', {
      sensitivity: 'base',
      numeric: true,
    })
  );

// Taxa usada para converter Agent Fees em USD para EUR na Visão Geral.
// Atualiza este valor quando quiseres usar outra taxa cambial.
const USD_TO_EUR_RATE = 0.92;

const fmt = (v, currency = 'EUR') =>
  new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Number(v) || 0);

const getFeeCurrency = (p) => p?.moeda || p?.currency || 'EUR';
const feeToEur = (p) => {
  const value = Number(p?.valor) || 0;
  return getFeeCurrency(p) === 'USD' ? value * USD_TO_EUR_RATE : value;
};
const fmtFee = (p) => fmt(p?.valor || 0, getFeeCurrency(p));
const calculateAgentFee = (salario, duracaoEpoca) =>
  (Number(salario) || 0) * (Number(duracaoEpoca) || 0) * 0.1;
const getContractSalary = (p) =>
  p?.salario ?? p?.salary ?? (p?.duracaoEpoca ? (Number(p?.valor) || 0) / ((Number(p?.duracaoEpoca) || 1) * 0.1) : '');
const getContractStatus = (p) =>
  p?.estado || p?.status || (p?.pendente ? 'pending' : 'signed');
const isPendingContract = (p) => getContractStatus(p) === 'pending';
const isSignedContract = (p) => getContractStatus(p) !== 'pending';
const hasValidContractPlacement = (p) =>
  !!(p && p.clube && p.cidade && p.pais && Number(p.valor) > 0);
const findContractForAthlete = (athlete, contracts = []) => {
  if (!athlete?.nome) return null;
  const name = normalizeText(athlete.nome);
  return (
    contracts.find(
      (c) => normalizeText(c.nome) === name && hasValidContractPlacement(c)
    ) || null
  );
};
const uid = () => Date.now() + Math.random();
function groupBy(arr, key, val) {
  return arr.reduce((acc, item) => {
    const k = item[key];
    if (!acc[k]) acc[k] = { label: k, total: 0, count: 0 };
    acc[k].total += val === 'valor' ? feeToEur(item) : item[val];
    acc[k].count++;
    return acc;
  }, {});
}


const dayMs = 24 * 60 * 60 * 1000;
const daysPending = (p) => {
  const created = Number(p?.createdAt) || Date.now();
  return Math.max(0, Math.floor((Date.now() - created) / dayMs));
};
const isOverduePending = (p) => isPendingContract(p) && daysPending(p) > 3;

function summarizeTopCountry(contracts = []) {
  const signed = contracts.filter(isSignedContract);
  const grouped = signed.reduce((acc, c) => {
    const country = c.pais || 'Unknown';
    if (!acc[country]) acc[country] = { country, total: 0, count: 0 };
    acc[country].total += feeToEur(c);
    acc[country].count += 1;
    return acc;
  }, {});
  return Object.values(grouped).sort((a, b) => b.total - a.total)[0] || null;
}

function summarizeTopMarket(contracts = []) {
  const grouped = (contracts || [])
    .filter((contract) => isSignedContract(contract) && (contract.division || contract.league))
    .reduce((acc, contract) => {
      const league = contract.division || contract.league || '';
      if (!league) return acc;
      if (!acc[league]) {
        acc[league] = { league, contracts: 0 };
      }
      acc[league].contracts += 1;
      return acc;
    }, {});

  return (
    Object.values(grouped)
      .sort((a, b) => b.contracts - a.contracts)[0] || null
  );
}

// ─── LOGO REAL ────────────────────────────────────────────────────────────────
function HoopTicketLogo({ size = 36 }) {
  return (
    <img
      src={`data:image/png;base64,${LOGO_B64}`}
      alt="HoopTicket"
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        borderRadius: 6,
      }}
    />
  );
}

// ─── AVATAR COM INICIAIS ──────────────────────────────────────────────────────
function PlayerAvatar({ player, size = 42 }) {
  const safeName = player?.nome || '?';
  const initials = safeName
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        flexShrink: 0,
        background: `${HT_ORANGE}18`,
        border: `2px solid ${HT_ORANGE}55`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        style={{ color: HT_ORANGE, fontWeight: 900, fontSize: size * 0.33 }}
      >
        {initials}
      </span>
    </div>
  );
}

// ─── YOUTUBE UTILS ────────────────────────────────────────────────────────────
function getYoutubeId(url = '') {
  if (!url) return null;
  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
  );
  return m ? m[1] : null;
}
function getYoutubeThumbnail(url) {
  const id = getYoutubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

// ─── GLOBO 3D COM MAPA ────────────────────────────────────────────────────────
function Globe3D({ players, onCityClick }) {
  const globeRef = useRef(null);
  const [countries, setCountries] = useState([]);
  const [ready, setReady] = useState(false);

  const byCity = useMemo(() => {
    const r = {};
    players.forEach((p) => {
      const c = getPlayerCoords(p);
      if (!c) return;
      const key = `${p.cidade}-${p.pais || ''}`;
      if (!r[key]) {
        r[key] = {
          cidade: p.cidade,
          pais: p.pais,
          lat: c.lat,
          lng: c.lng,
          players: [],
        };
      }
      r[key].players.push(p);
    });

    return Object.values(r).map((c) => ({
      ...c,
      count: c.players.length,
      total: c.players.reduce(
        (sum, p) => sum + (isSignedContract(p) ? feeToEur(p) : 0),
        0
      ),
      hasPending: c.players.some(isPendingContract),
      hasSigned: c.players.some(isSignedContract),
    }));
  }, [players]);

  useEffect(() => {
    let active = true;
    fetch(
      'https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson'
    )
      .then((res) => res.json())
      .then((data) => {
        if (active) setCountries(data.features || []);
      })
      .catch(() => {
        if (active) setCountries([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!globeRef.current) return;
    globeRef.current.pointOfView({ lat: 20, lng: -18, altitude: 2.15 }, 900);
    const controls = globeRef.current.controls?.();
    if (controls) {
      controls.enableZoom = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.45;
      controls.enableDamping = true;
    }
    setReady(true);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 390,
          height: 'min(390px, calc(100vw - 32px))',
          minHeight: 360,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 28,
          overflow: 'hidden',
        }}
      >
        <Globe
          ref={globeRef}
          width={390}
          height={390}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"
          showAtmosphere={true}
          atmosphereColor="#7DD3FC"
          atmosphereAltitude={0.18}
          polygonsData={countries}
          polygonCapColor={() => 'rgba(255,255,255,0.12)'}
          polygonSideColor={() => 'rgba(255,255,255,0.03)'}
          polygonStrokeColor={() => 'rgba(255,255,255,0.42)'}
          polygonAltitude={0.006}
          pointsData={byCity}
          pointLat="lat"
          pointLng="lng"
          pointAltitude={0.055}
          pointRadius={(d) => 0.34 + Math.min(d.count, 8) * 0.055}
          pointColor={(d) => (d.hasSigned ? HT_ORANGE : '#9CA3AF')}
          pointResolution={28}
          onPointClick={(d) => onCityClick && onCityClick(d)}
          htmlElementsData={byCity}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.058}
          htmlElement={(d) => {
            const wrap = document.createElement('div');
            wrap.style.position = 'relative';
            wrap.style.width = '64px';
            wrap.style.height = '64px';
            // Área invisível maior e centrada para facilitar o toque no telemóvel.
            wrap.style.transform = 'translate(-50%, -100%)';
            wrap.style.cursor = 'pointer';
            wrap.style.display = 'flex';
            wrap.style.alignItems = 'center';
            wrap.style.justifyContent = 'center';
            wrap.style.pointerEvents = 'auto';

            const pin = document.createElement('div');
            pin.style.width = '31px';
            pin.style.height = '31px';
            pin.style.borderRadius = '50% 50% 50% 0';
            pin.style.border = '2.5px solid white';
            pin.style.background = d.hasSigned ? HT_ORANGE : '#9CA3AF';
            pin.style.boxShadow = d.hasSigned
              ? '0 5px 18px rgba(232,80,10,0.52)'
              : '0 5px 18px rgba(107,114,128,0.38)';
            pin.style.transform = 'rotate(-45deg)';
            pin.style.position = 'relative';
            pin.style.animation = 'pinPulse 1.8s ease-in-out infinite';
            pin.innerHTML = `<span style="position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:50%;background:white;transform:translate(-50%,-50%);"></span>`;

            wrap.appendChild(pin);
            wrap.onclick = (event) => {
              event.stopPropagation();
              onCityClick && onCityClick(d);
            };
            return wrap;
          }}
        />
      </div>

      {!ready && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#F7F4EF',
            borderRadius: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              border: `3px solid ${HT_BORDER}`,
              borderTopColor: HT_ORANGE,
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }}
          />
          <div style={{ color: HT_MUTED, fontSize: 13 }}>
            A carregar globo...
          </div>
        </div>
      )}

      <div
        style={{
          textAlign: 'center',
          color: HT_MUTED,
          fontSize: 11,
          marginTop: -8,
          paddingBottom: 8,
        }}
      >
        Arrasta para rodar · Toca num ponto{' '}
        <span style={{ color: HT_ORANGE }}>●</span> para ver atletas
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes pinPulse{0%,100%{filter:drop-shadow(0 0 0 rgba(232,80,10,0.16));}50%{filter:drop-shadow(0 0 9px rgba(232,80,10,0.58));}}`}</style>
    </div>
  );
}

// ─── DRAWER DE ATLETAS DA CIDADE ──────────────────────────────────────────────
function CityDrawer({ city, onClose }) {
  if (!city) return null;
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(17,24,39,0.35)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: HT_CARD,
          borderRadius: '20px 20px 0 0',
          border: `1px solid ${HT_BORDER}`,
          width: '100%',
          maxWidth: 430,
          margin: '0 auto',
          maxHeight: '72vh',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '12px 0 0',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 40,
              height: 4,
              background: '#D1D5DB',
              borderRadius: 2,
            }}
          />
        </div>
        <div
          style={{
            padding: '14px 20px 12px',
            borderBottom: `1px solid ${HT_BORDER}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ color: HT_TEXT, fontWeight: 800, fontSize: 16 }}>
              📍 {city.cidade}
            </div>
            <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
              {city.count} atleta{city.count > 1 ? 's' : ''} · {fmt(city.total)}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: HT_SOFT,
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 10,
              color: HT_MUTED,
              width: 34,
              height: 34,
              cursor: 'pointer',
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ overflowY: 'auto', flex: 1, padding: '4px 0 24px' }}>
          {city.players.map((p, i) => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '13px 20px',
                borderBottom:
                  i < city.players.length - 1
                    ? `1px solid ${HT_BORDER}`
                    : 'none',
              }}
            >
              <PlayerAvatar player={p} size={50} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    color: HT_TEXT,
                    fontWeight: 700,
                    fontSize: 14,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.nome}
                </div>
                <div
                  style={{
                    color: HT_MUTED,
                    fontSize: 12,
                    marginTop: 2,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.clube}
                </div>
                <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 1 }}>
                  {getCountryCode(p.pais)}
                </div>
              </div>
              <div
                style={{
                  color: HT_ORANGE,
                  fontWeight: 800,
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                {fmtFee(p)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MODAL EDITAR / ADICIONAR ─────────────────────────────────────────────────
function PlayerModal({ player, roster = [], onSave, onClose }) {
  const [form, setForm] = useState(
    player || {
      nome: '',
      posicao: '',
      clube: '',
      cidade: '',
      pais: '',
      division: '',
      salario: '',
      duracaoEpoca: '',
      valor: '',
      moeda: 'EUR',
      estado: 'pending',
      highlights: '',
    }
  );

  const [showAthleteDropdown, setShowAthleteDropdown] = useState(false);
  const [leagueSearch, setLeagueSearch] = useState('');
  const [clubPaysAgentFee, setClubPaysAgentFee] = useState(
    player?.clubPaysAgentFee !== undefined ? player.clubPaysAgentFee : true
  );
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const salarioValue = form.salario ?? getContractSalary(form);
  const duracaoValue = form.duracaoEpoca ?? form.seasonDuration ?? '';
  const calculatedAgentFee = clubPaysAgentFee
    ? calculateAgentFee(salarioValue, duracaoValue)
    : 0;

  const contractLeagueOptions = getLeagueDivisionsForCountry(form.pais);
  const filteredContractLeagues = contractLeagueOptions.filter((league) =>
    normalizeText(league).includes(normalizeText(leagueSearch))
  );

  const updateCity = (value) => {
    const autoCountry = getCountryForCity(value);
    setForm((f) => {
      const nextPais = autoCountry || f.pais;
      const countryChanged = autoCountry && autoCountry !== f.pais;
      return {
        ...f,
        cidade: value,
        pais: nextPais,
        division: countryChanged ? '' : f.division,
      };
    });
    if (autoCountry) setLeagueSearch('');
  };

  const autofillCountryFromCity = async () => {
    if (!form.cidade || form.pais) return;
    const localCountry = getCountryForCity(form.cidade);
    if (localCountry) {
      setForm((f) => ({
        ...f,
        pais: localCountry,
        division: localCountry !== f.pais ? '' : f.division,
      }));
      setLeagueSearch('');
      return;
    }
    const resolved = await resolveCityCoords(form.cidade, '');
    if (resolved?.pais) {
      const resolvedCountry = getCountryCode(resolved.pais);
      setForm((f) => ({
        ...f,
        pais: resolvedCountry,
        division: resolvedCountry !== f.pais ? '' : f.division,
      }));
      setLeagueSearch('');
    }
  };

  const athleteSuggestions = sortByName(roster)
    .filter((a) => normalizeText(a.nome).includes(normalizeText(form.nome)))
    .slice(0, 12);

  const selectAthlete = (athlete) => {
    setForm((f) => ({
      ...f,
      nome: athlete.nome,
      posicao: athlete.posicao || f.posicao,
      highlights: athlete.highlights || f.highlights || '',
    }));
    setShowAthleteDropdown(false);
  };

  const handleSave = async () => {
    if (!form.nome || !form.clube || !form.cidade || !salarioValue || !duracaoValue) {
      alert('Preenche os campos obrigatórios.');
      return;
    }

    const localCountry = form.pais || getCountryForCity(form.cidade);
    const coords = await resolveCityCoords(form.cidade, localCountry);
    const finalCountry = getCountryCode(
      form.pais || coords?.pais || localCountry
    );

    if (!finalCountry) {
      alert(
        'Não consegui preencher o país automaticamente. Escreve o país manualmente.'
      );
      return;
    }

    if (!coords) {
      alert(
        'Não consegui reconhecer essa cidade. Confirma o nome da cidade e país.'
      );
      return;
    }

    onSave({
      ...form,
      cidade: coords.cidade || form.cidade,
      pais: finalCountry,
      lat: coords.lat,
      lng: coords.lng,
      salario: parseFloat(salarioValue),
      duracaoEpoca: parseFloat(duracaoValue),
      valor: calculatedAgentFee,
      clubPaysAgentFee,
      moeda: form.moeda || 'EUR',
      estado: form.estado || 'pending',
      highlights: form.highlights || '',
      id: form.id || uid(),
    });
  };

  const inp = {
    width: '100%',
    boxSizing: 'border-box',
    background: HT_SOFT,
    border: `1px solid ${HT_BORDER}`,
    borderRadius: 10,
    padding: '11px 12px',
    fontSize: 16,
    color: HT_TEXT,
    outline: 'none',
  };

  const lbl = {
    display: 'block',
    color: HT_MUTED,
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 5,
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 20000,
        background: 'rgba(17,24,39,0.42)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: '20px 20px 0 0',
          padding: '24px 24px 0',
          width: '100%',
          maxWidth: 520,
          maxHeight: '90vh',
          overflowY: 'auto',
          paddingBottom: 'calc(18px + env(safe-area-inset-bottom, 0px))',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            width: 40,
            height: 4,
            background: '#D1D5DB',
            borderRadius: 2,
            margin: '0 auto 22px',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <PlayerAvatar player={form} size={68} />
          <div>
            <div style={{ color: HT_TEXT, fontWeight: 800, fontSize: 17 }}>
              {player?.id ? 'Editar Registo' : 'Novo Registo'}
            </div>
            <div style={{ color: HT_MUTED, fontSize: 12, marginTop: 4 }}>
              {form.posicao || 'Posição não definida'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div style={{ position: 'relative' }}>
            <label style={lbl}>Atleta</label>
            <input
              value={form.nome}
              onFocus={() => setShowAthleteDropdown(true)}
              onChange={(e) => {
                set('nome', e.target.value);
                setShowAthleteDropdown(true);
              }}
              placeholder="Escrever nome do atleta..."
              style={inp}
            />
            {showAthleteDropdown &&
              form.nome &&
              athleteSuggestions.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: 0,
                    right: 0,
                    zIndex: 200,
                    background: '#FFFFFF',
                    border: `1px solid ${HT_BORDER}`,
                    borderRadius: 12,
                    maxHeight: 220,
                    overflowY: 'auto',
                    boxShadow: '0 14px 30px rgba(17,24,39,0.16)',
                  }}
                >
                  {athleteSuggestions.map((a, index) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => selectAthlete(a)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        background: 'transparent',
                        border: 'none',
                        borderBottom:
                          index < athleteSuggestions.length - 1
                            ? `1px solid ${HT_BORDER}`
                            : 'none',
                        textAlign: 'left',
                        color: HT_TEXT,
                        fontSize: 14,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {a.nome}
                    </button>
                  ))}
                </div>
              )}
            {roster.length === 0 && (
              <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 6 }}>
                Cria primeiro o jogador na lista de jogadores.
              </div>
            )}
          </div>

          <div>
            <label style={lbl}>Clube</label>
            <input
              value={form.clube}
              onChange={(e) => set('clube', e.target.value)}
              placeholder="Ex: Sporting CP"
              style={inp}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 76px',
              gap: 8,
              alignItems: 'end',
            }}
          >
            <div>
              <label style={lbl}>Cidade</label>
              <input
                value={form.cidade}
                onChange={(e) => updateCity(e.target.value)}
                onBlur={autofillCountryFromCity}
                placeholder="Ex: Lisboa"
                style={inp}
              />
            </div>
            <div>
              <label style={lbl}>País</label>
              <input
                value={form.pais}
                onChange={(e) => {
                  const nextPais = getCountryCode(e.target.value);
                  setForm((f) => ({
                    ...f,
                    pais: nextPais,
                    division: nextPais !== f.pais ? '' : f.division,
                  }));
                  setLeagueSearch('');
                }}
                placeholder="PT"
                maxLength={2}
                autoCapitalize="characters"
                style={{
                  ...inp,
                  textAlign: 'center',
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  background: form.pais ? HT_SOFT : '#F9FAFB',
                  paddingLeft: 8,
                  paddingRight: 8,
                }}
              />
            </div>
          </div>

          <div>
            <label style={lbl}>Liga / Divisão</label>
            <input
              value={leagueSearch}
              onChange={(e) => setLeagueSearch(e.target.value)}
              placeholder={form.pais ? (form.division || 'Pesquisar liga/divisão...') : 'Preenche o país primeiro...'}
              style={inp}
            />
            {form.division && (
              <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 6 }}>
                Selecionado: {form.division}
              </div>
            )}
            <div
              style={{
                marginTop: 8,
                maxHeight: 150,
                overflowY: filteredContractLeagues.length > 4 ? 'auto' : 'visible',
                border: `1px solid ${HT_BORDER}`,
                borderRadius: 12,
                background: HT_SOFT,
              }}
            >
              {filteredContractLeagues.map((league) => (
                <button
                  key={league}
                  type="button"
                  onClick={() => {
                    set('division', league);
                    setLeagueSearch('');
                  }}
                  style={{
                    width: '100%',
                    border: 'none',
                    borderBottom: `1px solid ${HT_BORDER}`,
                    background: form.division === league ? `${HT_ORANGE}14` : 'transparent',
                    color: form.division === league ? HT_ORANGE : HT_TEXT,
                    padding: '10px 12px',
                    textAlign: 'left',
                    fontSize: 13,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {league}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
            }}
          >
            <div>
              <label style={lbl}>Salário</label>
              <input
                type="number"
                value={salarioValue}
                onChange={(e) => set('salario', e.target.value)}
                placeholder="Mensal"
                style={inp}
              />
            </div>
            <div>
              <label style={lbl}>Duração da Época</label>
              <input
                type="number"
                value={duracaoValue}
                onChange={(e) => set('duracaoEpoca', e.target.value)}
                placeholder="Meses"
                style={inp}
              />
            </div>
          </div>

          {/* Checkbox — clube paga agent fee */}
          <div
            onClick={() => setClubPaysAgentFee((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '13px 14px',
              borderRadius: 13,
              border: `1.5px solid ${clubPaysAgentFee ? HT_ORANGE : HT_BORDER}`,
              background: clubPaysAgentFee ? `${HT_ORANGE}12` : HT_SOFT,
              cursor: 'pointer',
              transition: 'all 0.18s ease',
              userSelect: 'none',
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 7,
                border: `2px solid ${clubPaysAgentFee ? HT_ORANGE : '#CBD5E1'}`,
                background: clubPaysAgentFee ? HT_ORANGE : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.15s ease',
              }}
            >
              {clubPaysAgentFee && (
                <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                  <polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div>
              <div style={{ color: clubPaysAgentFee ? HT_ORANGE : HT_TEXT, fontWeight: 800, fontSize: 14 }}>
                Clube paga Agent Fee
              </div>
              <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 2 }}>
                {clubPaysAgentFee ? 'Agent fee calculada automaticamente (10%)' : 'Agent fee = 0 neste contrato'}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 118px',
              gap: 10,
            }}
          >
            <div>
              <label style={lbl}>Agent Fee</label>
              <input
                type="text"
                value={clubPaysAgentFee ? fmt(calculatedAgentFee, form.moeda || 'EUR') : fmt(0, form.moeda || 'EUR')}
                readOnly
                style={{ ...inp, fontWeight: 900, color: clubPaysAgentFee ? HT_ORANGE : HT_MUTED, opacity: clubPaysAgentFee ? 1 : 0.5 }}
              />
            </div>
            <div>
              <label style={lbl}>Moeda</label>
              <select
                value={form.moeda || 'EUR'}
                onChange={(e) => set('moeda', e.target.value)}
                style={{ ...inp, appearance: 'none' }}
              >
                <option value="EUR">EUR €</option>
                <option value="USD">USD $</option>
              </select>
            </div>
          </div>

          <div>
            <label style={lbl}>Estado do contrato</label>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
              }}
            >
              <button
                type="button"
                onClick={() => set('estado', 'pending')}
                style={{
                  padding: '11px 12px',
                  borderRadius: 12,
                  border: `1px solid ${
                    (form.estado || 'pending') === 'pending'
                      ? HT_ORANGE
                      : HT_BORDER
                  }`,
                  background:
                    (form.estado || 'pending') === 'pending'
                      ? `${HT_ORANGE}12`
                      : HT_SOFT,
                  color:
                    (form.estado || 'pending') === 'pending'
                      ? HT_ORANGE
                      : HT_MUTED,
                  fontWeight: 900,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                ⏳ Pendente
              </button>
              <button
                type="button"
                onClick={() => set('estado', 'signed')}
                style={{
                  padding: '11px 12px',
                  borderRadius: 12,
                  border: `1px solid ${
                    (form.estado || 'pending') === 'signed'
                      ? HT_ORANGE
                      : HT_BORDER
                  }`,
                  background:
                    (form.estado || 'pending') === 'signed'
                      ? `${HT_ORANGE}12`
                      : HT_SOFT,
                  color:
                    (form.estado || 'pending') === 'signed'
                      ? HT_ORANGE
                      : HT_MUTED,
                  fontWeight: 900,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                ✓ Assinado
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'sticky',
            bottom: 0,
            zIndex: 5,
            display: 'flex',
            gap: 10,
            marginTop: 22,
            padding: '14px 0 calc(10px + env(safe-area-inset-bottom, 0px))',
            background: HT_CARD,
            borderTop: `1px solid ${HT_BORDER}`,
          }}
        >
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: 13,
              background: 'transparent',
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 12,
              color: HT_MUTED,
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 2,
              padding: 13,
              background: HT_ORANGE,
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── KPI CARD ─────────────────────────────────────────────────────────────────
function KpiCard({ icon, label, value, sub }) {
  return (
    <div
      style={{
        background: HT_CARD,
        border: `1px solid ${HT_BORDER}`,
        borderRadius: 18,
        padding: '17px 16px',
        display: 'flex',
        boxShadow: '0 12px 30px rgba(17,24,39,0.06)',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <div style={{ fontSize: 20 }}>{icon}</div>
      <div
        style={{
          color: HT_MUTED,
          fontSize: 10,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </div>
      <div
        style={{
          color: HT_TEXT,
          fontSize: 20,
          fontWeight: 900,
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ color: HT_ORANGE, fontSize: 11, fontWeight: 600 }}>
          {sub}
        </div>
      )}
    </div>
  );
}

function PremiumEmptyState({
  icon = '🏀',
  title,
  description,
  cta,
  onAction,
  compact = false,
}) {
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        padding: compact ? '26px 18px' : '38px 22px',
        background:
          'linear-gradient(145deg,#FFFFFF 0%,#F8FAFC 54%,#FFF4ED 130%)',
        border: `1px solid ${HT_BORDER}`,
        borderRadius: 18,
        boxShadow: '0 16px 38px rgba(17,24,39,0.07)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: -34,
          top: -42,
          width: 118,
          height: 118,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(232,80,10,0.16), transparent 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: -44,
          bottom: -58,
          width: 132,
          height: 132,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(17,24,39,0.07), transparent 70%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 20,
            background: `${HT_ORANGE}12`,
            border: `1px solid ${HT_ORANGE}24`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            boxShadow: '0 12px 28px rgba(232,80,10,0.10)',
            marginBottom: 14,
          }}
        >
          {icon}
        </div>
        <div
          style={{
            color: HT_TEXT,
            fontWeight: 950,
            fontSize: compact ? 17 : 20,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        {description && (
          <div
            style={{
              color: HT_MUTED,
              fontSize: 13,
              lineHeight: 1.45,
              maxWidth: 280,
              marginTop: 7,
              fontWeight: 650,
            }}
          >
            {description}
          </div>
        )}
        {cta && onAction && (
          <button
            onClick={onAction}
            style={{
              marginTop: 16,
              background: HT_ORANGE,
              border: 'none',
              borderRadius: 14,
              color: '#fff',
              fontWeight: 950,
              fontSize: 13,
              padding: '11px 16px',
              cursor: 'pointer',
              boxShadow: '0 12px 24px rgba(232,80,10,0.22)',
            }}
          >
            {cta}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── PLAYER PROFILE MODAL ────────────────────────────────────────────────────
function PlayerProfileModal({ player, contracts = [], onClose, onEdit }) {
  const [copied, setCopied] = useState(false);
  const ytThumb = getYoutubeThumbnail(player?.highlights);
  const contract = hasValidContractPlacement(player)
    ? player
    : findContractForAthlete(player, contracts);
  const showPlacement = !!contract;
  const placementStatus =
    showPlacement && isPendingContract(contract) ? 'Pendente' : 'Assinado';

  const handleShare = async () => {
    const text = `🏀 ${player.nome}${
      player.posicao ? `\n🏷️ ${player.posicao}` : ''
    }${
      showPlacement
        ? `\n📍 ${contract.clube} · ${contract.cidade}, ${
            getCountryCode(contract.pais)
          }\n💰 ${fmtFee(contract)}`
        : ''
    }${player.highlights ? `\n🎬 Highlights: ${player.highlights}` : ''}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: player.nome, text });
      } catch {}
    } else {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        background: 'rgba(9,11,16,0.66)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'linear-gradient(180deg,#FFFFFF 0%,#F7F7F8 100%)',
          border: `1px solid ${HT_BORDER}`,
          borderRadius: '28px 28px 0 0',
          width: '100%',
          maxWidth: 520,
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 -24px 58px rgba(17,24,39,0.28)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '14px 0 0',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 42,
              height: 4,
              background: '#D1D5DB',
              borderRadius: 2,
            }}
          />
        </div>

        <div
          style={{
            margin: '16px 18px 0',
            borderRadius: 24,
            padding: '18px 16px',
            background:
              'linear-gradient(142deg,#0B0D12 0%,#151A24 62%,#E8500A 155%)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 18px 38px rgba(17,24,39,0.20)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: -32,
              top: -42,
              width: 128,
              height: 128,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(232,80,10,0.32), transparent 70%)',
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 15,
              position: 'relative',
              zIndex: 1,
            }}
          >
            <PlayerAvatar player={player} size={76} />
            <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
              <div
                style={{
                  color: '#FFFFFF',
                  fontWeight: 950,
                  fontSize: 23,
                  lineHeight: 1.04,
                  letterSpacing: '-0.04em',
                }}
              >
                {player.nome}
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 7,
                  flexWrap: 'wrap',
                  marginTop: 9,
                }}
              >
                {player.posicao && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'rgba(255,255,255,0.10)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      color: '#FFFFFF',
                      borderRadius: 999,
                      padding: '6px 10px',
                      fontSize: 10,
                      fontWeight: 950,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    🏷️ {player.posicao}
                  </span>
                )}
                {showPlacement && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: isPendingContract(contract)
                        ? 'rgba(255,255,255,0.10)'
                        : 'rgba(232,80,10,0.20)',
                      border: `1px solid ${
                        isPendingContract(contract)
                          ? 'rgba(255,255,255,0.16)'
                          : 'rgba(232,80,10,0.40)'
                      }`,
                      color: '#FFFFFF',
                      borderRadius: 999,
                      padding: '6px 10px',
                      fontSize: 10,
                      fontWeight: 950,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {isPendingContract(contract) ? '⏳' : '✓'} {placementStatus}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.10)',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 12,
                color: '#fff',
                width: 34,
                height: 34,
                cursor: 'pointer',
                fontSize: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {showPlacement && (
          <div style={{ padding: '16px 22px 0' }}>
            <div
              style={{
                background: '#FFFFFF',
                border: `1px solid ${HT_BORDER}`,
                borderRadius: 20,
                padding: '15px 15px',
                boxShadow: '0 12px 28px rgba(17,24,39,0.06)',
              }}
            >
              <div
                style={{
                  color: HT_MUTED,
                  fontSize: 10,
                  fontWeight: 950,
                  textTransform: 'uppercase',
                  letterSpacing: '0.10em',
                  marginBottom: 12,
                }}
              >
                Colocação atual
              </div>
              <div
                style={{
                  color: HT_TEXT,
                  fontSize: 17,
                  fontWeight: 950,
                  letterSpacing: '-0.03em',
                  marginBottom: 10,
                }}
              >
                {contract.clube}
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'linear-gradient(180deg,#FFFFFF,#F8FAFC)',
                    border: `1px solid ${HT_BORDER}`,
                    borderRadius: 999,
                    padding: '7px 11px',
                    color: HT_TEXT,
                    fontSize: 12,
                    fontWeight: 850,
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: `${HT_ORANGE}14`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    📍
                  </span>
                  {contract.cidade}, {getCountryCode(contract.pais)}
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: `${HT_ORANGE}10`,
                    border: `1px solid ${HT_ORANGE}28`,
                    borderRadius: 999,
                    padding: '7px 11px',
                    color: HT_ORANGE,
                    fontSize: 12,
                    fontWeight: 950,
                  }}
                >
                  💰 {fmtFee(contract)}
                </span>
              </div>
            </div>
          </div>
        )}

        {player.highlights && (
          <div style={{ padding: '18px 22px 0' }}>
            <div
              style={{
                color: HT_MUTED,
                fontSize: 10,
                fontWeight: 950,
                textTransform: 'uppercase',
                letterSpacing: '0.10em',
                marginBottom: 9,
              }}
            >
              Media card
            </div>
            <a
              href={player.highlights}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                borderRadius: 22,
                overflow: 'hidden',
                position: 'relative',
                textDecoration: 'none',
                border: '1px solid rgba(17,24,39,0.10)',
                boxShadow: '0 18px 42px rgba(17,24,39,0.14)',
                background: '#111827',
              }}
            >
              {ytThumb ? (
                <div style={{ position: 'relative' }}>
                  <img
                    src={ytThumb}
                    alt="Highlights"
                    style={{
                      width: '100%',
                      display: 'block',
                      height: 210,
                      objectFit: 'cover',
                      filter: 'saturate(1.05) contrast(1.03)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(11,13,18,0.00) 0%, rgba(11,13,18,0.10) 52%, rgba(11,13,18,0.38) 100%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: 16,
                      right: 16,
                      bottom: 15,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 14,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          color: 'rgba(255,255,255,0.70)',
                          fontSize: 10,
                          fontWeight: 950,
                          textTransform: 'uppercase',
                          letterSpacing: '0.12em',
                          marginBottom: 4,
                        }}
                      >
                        Highlights
                      </div>
                      <div
                        style={{
                          color: '#fff',
                          fontSize: 17,
                          fontWeight: 950,
                          letterSpacing: '-0.03em',
                        }}
                      >
                        Ver tape do atleta
                      </div>
                    </div>
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        background: HT_ORANGE,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 28px rgba(232,80,10,0.45)',
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{ color: '#fff', fontSize: 20, marginLeft: 3 }}
                      >
                        ▶
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    padding: '18px 18px',
                    minHeight: 130,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'linear-gradient(142deg,#111827,#1F2937)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        color: 'rgba(255,255,255,0.62)',
                        fontSize: 10,
                        fontWeight: 950,
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        marginBottom: 5,
                      }}
                    >
                      Highlights
                    </div>
                    <span
                      style={{
                        color: '#FFFFFF',
                        fontSize: 16,
                        fontWeight: 900,
                      }}
                    >
                      Ver no YouTube
                    </span>
                  </div>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      background: HT_ORANGE,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      style={{ color: '#fff', fontSize: 18, marginLeft: 2 }}
                    >
                      ▶
                    </span>
                  </div>
                </div>
              )}
            </a>
          </div>
        )}

        {!player.highlights && (
          <div style={{ padding: '18px 22px 0' }}>
            <PremiumEmptyState
              compact
              icon="🎬"
              title="Increase scouting visibility"
              description="Adiciona highlights para transformar este perfil num media card pronto a partilhar."
              cta="+ Add highlights"
              onAction={() => {
                onEdit(player);
                onClose();
              }}
            />
          </div>
        )}

        <div
          style={{
            padding: '20px 22px 32px',
            display: 'flex',
            gap: 10,
            marginTop: 4,
          }}
        >
          <button
            onClick={handleShare}
            style={{
              flex: 1,
              padding: '13px 0',
              background: copied ? '#22c55e' : '#FFFFFF',
              border: `1px solid ${copied ? '#22c55e' : HT_BORDER}`,
              borderRadius: 14,
              color: copied ? '#fff' : HT_TEXT,
              fontWeight: 850,
              fontSize: 14,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              transition: 'all 0.2s',
            }}
          >
            {copied ? '✓ Copiado!' : '↗ Partilhar'}
          </button>
          <button
            onClick={() => {
              onEdit(player);
              onClose();
            }}
            style={{
              flex: 1,
              padding: '13px 0',
              background: HT_ORANGE,
              border: 'none',
              borderRadius: 14,
              color: '#fff',
              fontWeight: 900,
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 10px 24px rgba(232,80,10,0.22)',
            }}
          >
            Editar
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PLAYER CARD ──────────────────────────────────────────────────────────────

function PlayerCard({ p, onEdit, onDelete, onProfile }) {
  const [confirm, setConfirm] = useState(false);
  const pendingContract = isPendingContract(p);
  const statusLabel = pendingContract ? 'Pendente' : 'Assinado';
  const statusIcon = pendingContract ? '⏳' : '✓';
  const statusColor = pendingContract ? '#F59E0B' : '#22C55E';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        boxSizing: 'border-box',
        overflow: 'hidden',
        marginBottom: 16,
        borderRadius: 20,
        border: '1px solid rgba(255,255,255,0.10)',
        background:
          'linear-gradient(142deg, #090B10 0%, #111827 52%, #2A1309 78%, #E8500A 145%)',
        boxShadow: pendingContract
          ? '0 18px 38px rgba(17,24,39,0.20)'
          : '0 24px 52px rgba(17,24,39,0.22)',
        color: '#FFFFFF',
      }}
    >
      <div
        style={{
          position: 'absolute',
          right: -42,
          top: -46,
          width: 148,
          height: 148,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(232,80,10,0.38) 0%, rgba(232,80,10,0.08) 54%, transparent 72%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 18,
          bottom: 14,
          width: 84,
          height: 1,
          background:
            'linear-gradient(90deg, rgba(232,80,10,0.9), transparent)',
        }}
      />

      <div
        onClick={() => onProfile(p)}
        role="button"
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '18px 18px 14px',
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              minWidth: 0,
            }}
          >
            <PlayerAvatar player={p} size={64} />
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div
                style={{
                  color: 'rgba(255,255,255,0.58)',
                  fontSize: 9,
                  fontWeight: 950,
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  marginBottom: 5,
                }}
              >
                Athlete Card
              </div>
              <div
                style={{
                  color: '#FFFFFF',
                  fontWeight: 950,
                  fontSize: 22,
                  lineHeight: 1.08,
                  letterSpacing: '-0.04em',
                  overflow: 'visible',
                  whiteSpace: 'normal',
                  maxWidth: 210,
                  marginTop: 4,
                  paddingBottom: 4,
                }}
              >
                {p.nome}
              </div>
            </div>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: 'rgba(255,255,255,0.10)',
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: 999,
              padding: '7px 10px',
              color: '#fff',
              fontSize: 10,
              fontWeight: 950,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              flexShrink: 0,
            }}
          >
            <span style={{ color: statusColor }}>{statusIcon}</span>{' '}
            {statusLabel}
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 9,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 16,
              padding: '11px 12px',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                color: 'rgba(255,255,255,0.56)',
                fontSize: 9,
                fontWeight: 950,
                textTransform: 'uppercase',
                letterSpacing: '0.11em',
                marginBottom: 4,
              }}
            >
              Position
            </div>
            <div
              style={{
                color: '#fff',
                fontSize: 13,
                fontWeight: 900,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {p.posicao || '—'}
            </div>
          </div>
          <div
            style={{
              background: 'rgba(198,161,91,0.13)',
              border: '1px solid rgba(198,161,91,0.30)',
              borderRadius: 16,
              padding: '11px 12px',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                color: 'rgba(255,255,255,0.62)',
                fontSize: 9,
                fontWeight: 950,
                textTransform: 'uppercase',
                letterSpacing: '0.11em',
                marginBottom: 4,
              }}
            >
              Agent Fee
            </div>
            <div
              style={{
                color: '#fff',
                fontSize: 16,
                fontWeight: 950,
                letterSpacing: '-0.03em',
              }}
            >
              {fmtFee(p)}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 18,
            padding: '12px 13px',
          }}
        >
          <div style={{ minWidth: 0, textAlign: 'left' }}>
            <div
              style={{
                color: 'rgba(255,255,255,0.56)',
                fontSize: 9,
                fontWeight: 950,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                marginBottom: 4,
              }}
            >
              Current placement
            </div>
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 850,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {p.clube || 'Sem clube'}
            </div>
            <div
              style={{
                color: 'rgba(255,255,255,0.64)',
                fontSize: 11,
                fontWeight: 700,
                marginTop: 2,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              📍 {p.cidade}, {getCountryCode(p.pais)}
            </div>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 999,
              padding: '7px 9px',
              color: 'rgba(255,255,255,0.82)',
              fontSize: 10,
              fontWeight: 950,
              whiteSpace: 'nowrap',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Profile
          </span>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          gap: 8,
          padding: '0 18px 18px',
        }}
      >
        <button
          onClick={() => onProfile(p)}
          style={{
            flex: 1,
            padding: '10px 0',
            background: '#FFFFFF',
            border: 'none',
            borderRadius: 14,
            color: HT_TEXT,
            fontWeight: 950,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          Ver Perfil
        </button>
        <button
          onClick={() => onEdit(p)}
          style={{
            flex: 1,
            padding: '10px 0',
            background: 'rgba(255,255,255,0.10)',
            border: '1px solid rgba(255,255,255,0.16)',
            borderRadius: 14,
            color: '#FFFFFF',
            fontWeight: 900,
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          Editar
        </button>
        {confirm ? (
          <>
            <button
              onClick={() => {
                onDelete(p.id);
                setConfirm(false);
              }}
              style={{
                flex: 1,
                padding: '10px 0',
                background: '#ef4444',
                border: 'none',
                borderRadius: 14,
                color: '#fff',
                fontWeight: 900,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              Confirmar
            </button>
            <button
              onClick={() => setConfirm(false)}
              style={{
                padding: '10px 12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 14,
                color: '#fff',
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </>
        ) : (
          <button
            onClick={() => setConfirm(true)}
            style={{
              flex: 1,
              padding: '10px 0',
              background: 'rgba(239,68,68,0.16)',
              border: '1px solid rgba(239,68,68,0.32)',
              borderRadius: 14,
              color: '#FCA5A5',
              fontWeight: 900,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Apagar
          </button>
        )}
      </div>
    </div>
  );
}

const getSeasonLabel = () => {
  const startYear = new Date().getFullYear();
  const endYearShort = String((startYear + 1) % 100).padStart(2, '0');
  return `${startYear}/${endYearShort}`;
};

function SectionTitle({ icon, title, center = false }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: center ? 'center' : 'flex-start',
        gap: 8,
        width: '100%',
        textAlign: center ? 'center' : 'left',
      }}
    >
      {icon && (
        <span
          style={{
            fontSize: 22,
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 26,
            height: 26,
            flexShrink: 0,
          }}
        >
          {icon}
        </span>
      )}
      <div
        style={{
          color: HT_TEXT,
          fontWeight: 900,
          fontSize: 22,
          lineHeight: 1.15,
        }}
      >
        {title}
      </div>
    </div>
  );
}

// ─── SECÇÕES ──────────────────────────────────────────────────────────────────
function OverviewSection({ contracts, roster, elite }) {
  const seasonLabel = getSeasonLabel();
  const signedContracts = contracts.filter(isSignedContract);
  const total = signedContracts.reduce((s, p) => s + feeToEur(p), 0);
  const agentFeeGoal = 10000;
  const goalProgress = Math.min(100, Math.round((total / agentFeeGoal) * 100));
  const totalContratos = signedContracts.length;
  const totalAtletas = roster.length;
  const totalElite = elite.length;
  const recent = [...signedContracts]
    .sort(
      (a, b) =>
        (Number(b.createdAt) || Number(b.id) || 0) -
        (Number(a.createdAt) || Number(a.id) || 0)
    )
    .slice(0, 6);
  return (
    <div style={{ padding: '0 16px 220px' }}>
      <div style={{ marginBottom: 14 }}>
        <SectionTitle title="Visão Geral" center />
      </div>

      <div
        style={{
          background:
            'linear-gradient(142deg, #090B10 0%, #111827 52%, #2A1309 78%, #E8500A 145%)',
          borderRadius: 30,
          padding: '22px 20px',
          marginBottom: 18,
          boxShadow: '0 24px 52px rgba(17,24,39,0.22)',
          overflow: 'hidden',
          position: 'relative',
          border: '1px solid rgba(255,255,255,0.10)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -42,
            top: -46,
            width: 148,
            height: 148,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(232,80,10,0.38) 0%, rgba(232,80,10,0.08) 54%, transparent 72%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 18,
            bottom: 14,
            width: 84,
            height: 1,
            background:
              'linear-gradient(90deg, rgba(232,80,10,0.9), transparent)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 28,
              fontWeight: 950,
              lineHeight: 1,
              letterSpacing: '-0.04em',
            }}
          >
            António Rocha
          </div>
          <div
            style={{
              color: 'rgba(255,255,255,0.86)',
              fontSize: 16,
              fontWeight: 800,
              marginTop: 4,
            }}
          >
            Season {seasonLabel}
          </div>

          <div style={{ marginTop: 18 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  color: 'rgba(255,255,255,0.66)',
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: '0.10em',
                  textTransform: 'uppercase',
                }}
              >
                Objetivo Agent Fees
              </div>
              <div style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 900 }}>
                {goalProgress}%
              </div>
            </div>
            <div
              style={{
                height: 10,
                background: 'rgba(255,255,255,0.13)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 999,
                overflow: 'hidden',
                boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.20)',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${goalProgress}%`,
                  background: 'linear-gradient(90deg,#E8500A 0%,#FFB26B 100%)',
                  borderRadius: 999,
                  boxShadow: '0 0 18px rgba(232,80,10,0.48)',
                  transition: 'width 420ms cubic-bezier(.22,1,.36,1)',
                }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 8,
              }}
            >
              <div
                style={{
                  color: 'rgba(255,255,255,0.62)',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {fmt(total)} acumulado
              </div>
              <div
                style={{
                  color: 'rgba(255,255,255,0.62)',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                Objetivo {fmt(agentFeeGoal)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          marginBottom: 20,
        }}
      >
        <KpiCard icon="💰" label="Agent Fees" value={fmt(total)} />
        <KpiCard icon="📄" label="Nº Contratos" value={totalContratos} />
        <KpiCard icon="🏀" label="Total de Atletas" value={totalAtletas} />
        <KpiCard icon="⭐" label="Elite Ticket" value={totalElite} />
      </div>
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 10px 26px rgba(17,24,39,0.05)',
        }}
      >
        <div
          style={{
            padding: '15px 16px',
            borderBottom: `1px solid ${HT_BORDER}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ color: HT_TEXT, fontWeight: 700, fontSize: 14 }}>
            Últimas Colocações
          </div>
          <div style={{ color: HT_MUTED, fontSize: 12 }}>
            últimas {recent.length}
          </div>
        </div>
        {recent.length === 0 ? (
          <div style={{ padding: '18px' }}>
            <PremiumEmptyState
              icon="🌍"
              title="No active placements yet"
              description="Quando fechares contratos, eles aparecem aqui como histórico rápido da tua season."
              compact
            />
          </div>
        ) : (
          recent.map((p, i) => (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                borderBottom:
                  i < recent.length - 1 ? `1px solid ${HT_BORDER}` : 'none',
              }}
            >
              <PlayerAvatar player={p} size={38} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    color: HT_TEXT,
                    fontWeight: 600,
                    fontSize: 13,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.nome}
                </div>
                <div
                  style={{
                    color: HT_MUTED,
                    fontSize: 11,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.clube} · {getCountryCode(p.pais)}
                </div>
              </div>
              <div
                style={{
                  color: HT_ORANGE,
                  fontWeight: 700,
                  fontSize: 13,
                  flexShrink: 0,
                }}
              >
                {fmtFee(p)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function MapSection({ filtered, pipeline = [] }) {
  const [cityDrawer, setCityDrawer] = useState(null);
  const topCountry = summarizeTopCountry(filtered);
  const topMarket = summarizeTopMarket(filtered);

  return (
    <div
      style={{
        padding: '0 16px 100px',
        width: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div style={{ marginBottom: 16, width: '100%', textAlign: 'center' }}>
        <SectionTitle title="Mapa" center />
        <div
          style={{
            color: HT_MUTED,
            fontSize: 13,
            marginTop: 4,
            textAlign: 'center',
          }}
        >
          Toca num pin para ver os atletas dessa cidade
        </div>
      </div>
      <div
        style={{
          background:
            'radial-gradient(circle at 50% 42%, #FFFFFF 0%, #F7FBFF 48%, #EEF3F8 100%)',
          border: `1px solid ${HT_BORDER}`,
          borderRadius: 20,
          overflow: 'hidden',
          padding: '4px 0 12px',
          minHeight: 390,
          width: '100%',
          maxWidth: 398,
          margin: '0 auto',
          boxSizing: 'border-box',
          boxShadow: '0 18px 42px rgba(17,24,39,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Globe3D players={filtered} onCityClick={setCityDrawer} />
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 398,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          marginTop: 12,
        }}
      >
        <button
          style={{
            background: HT_CARD,
            border: `1px solid ${HT_BORDER}`,
            borderRadius: 16,
            padding: 14,
            textAlign: 'left',
            boxShadow: '0 10px 26px rgba(17,24,39,0.05)',
          }}
        >
          <div style={{ color: HT_MUTED, fontSize: 11, fontWeight: 900, textTransform: 'uppercase' }}>
            Top Country
          </div>
          <div style={{ color: HT_TEXT, fontSize: 18, fontWeight: 900, marginTop: 6 }}>
            {topCountry?.country || '—'}
          </div>
          <div style={{ color: HT_ORANGE, fontSize: 15, fontWeight: 900, marginTop: 4 }}>
            {topCountry ? fmt(topCountry.total) : fmt(0)}
          </div>
          <div style={{ color: HT_MUTED, fontSize: 12, marginTop: 2 }}>
            {topCountry?.count || 0} contracts
          </div>
        </button>
        <button
          style={{
            background: HT_CARD,
            border: `1px solid ${HT_BORDER}`,
            borderRadius: 16,
            padding: 14,
            textAlign: 'left',
            boxShadow: '0 10px 26px rgba(17,24,39,0.05)',
          }}
        >
          <div style={{ color: HT_MUTED, fontSize: 11, fontWeight: 900, textTransform: 'uppercase' }}>
            Top Market
          </div>
          <div style={{ color: HT_TEXT, fontSize: 18, fontWeight: 900, marginTop: 6 }}>
            {topMarket?.league || '—'}
          </div>
          <div style={{ color: HT_ORANGE, fontSize: 15, fontWeight: 900, marginTop: 4 }}>
            {topMarket?.contracts || 0} contracts
          </div>
        </button>
      </div>
      {cityDrawer && (
        <CityDrawer city={cityDrawer} onClose={() => setCityDrawer(null)} />
      )}
    </div>
  );
}

function CountriesSection({ filtered }) {
  const byPais = Object.values(groupBy(filtered, 'pais', 'valor')).sort(
    (a, b) => b.total - a.total
  );
  return (
    <div style={{ padding: '0 16px 220px' }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 22 }}>
          Por País
        </div>
        <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
          {byPais.length} países
        </div>
      </div>
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 10px 26px rgba(17,24,39,0.05)',
        }}
      >
        <div
          style={{
            padding: '15px 16px',
            borderBottom: `1px solid ${HT_BORDER}`,
          }}
        >
          <div style={{ color: HT_TEXT, fontWeight: 700, fontSize: 14 }}>
            🏆 Ranking
          </div>
        </div>
        {byPais.map((p, i) => (
          <div
            key={p.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              borderBottom:
                i < byPais.length - 1 ? `1px solid ${HT_BORDER}` : 'none',
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: i < 3 ? `${HT_ORANGE}18` : HT_SOFT,
                color: i < 3 ? HT_ORANGE : HT_MUTED,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: 13,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: HT_TEXT, fontWeight: 600, fontSize: 14 }}>
                {p.label}
              </div>
              <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 2 }}>
                {p.count} atleta{p.count > 1 ? 's' : ''}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: HT_ORANGE, fontWeight: 700, fontSize: 13 }}>
                {fmt(p.total)}
              </div>
              <div style={{ color: HT_MUTED, fontSize: 11 }}>
                média {fmt(p.total / p.count)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContractsSection({
  filtered,
  onEdit,
  onDelete,
  onAdd,
  onProfile,
  onToggleStatus,
}) {
  const [tab, setTab] = useState('pending');
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const touchStartTime = useRef(0);
  const containerRef = useRef(null);
  const pending = filtered.filter(isPendingContract);
  const signed = filtered.filter(isSignedContract);
  const overdue = pending.filter(isOverduePending);
  const activeIndex = tab === 'pending' ? 0 : 1;

  const scrollPageToTop = () => {
    if (typeof window === 'undefined') return;
    requestAnimationFrame(() => {
      const el =
        document.scrollingElement || document.documentElement || document.body;
      el.scrollTo?.({ top: 0, behavior: 'smooth' });
      window.scrollTo?.({ top: 0, behavior: 'smooth' });
    });
  };

  const switchContractTab = (nextTab) => {
    if (nextTab === tab) {
      scrollPageToTop();
      return;
    }
    setTab(nextTab);
    setDragPx(0);
    scrollPageToTop();
  };

  const getContainerWidth = () =>
    containerRef.current?.clientWidth || window.innerWidth || 390;

  const handleTouchStart = (e) => {
    const t = e.touches?.[0];
    if (!t) return;
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
    touchStartTime.current = Date.now();
    setIsDragging(true);
    setDragPx(0);
  };

  const handleTouchMove = (e) => {
    const t = e.touches?.[0];
    if (!t || touchStartX.current === null || touchStartY.current === null)
      return;

    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    if (Math.abs(dy) > Math.abs(dx) * 1.12) return;

    // Movimento ligado ao dedo: o separador ao lado aparece em tempo real.
    // Nas pontas mantém uma resistência leve para não parecer rígido.
    const blocked =
      (activeIndex === 0 && dx > 0) || (activeIndex === 1 && dx < 0);
    const width = getContainerWidth();
    const maxDrag = width * 0.96;
    const resisted = blocked ? dx * 0.22 : dx * 0.82;
    const clamped =
      Math.sign(resisted) *
      Math.min(Math.abs(resisted), blocked ? width * 0.18 : maxDrag);

    setDragPx(clamped);
  };

  const handleTouchEnd = (e) => {
    const t = e.changedTouches?.[0];
    if (!t || touchStartX.current === null || touchStartY.current === null) {
      setIsDragging(false);
      setDragPx(0);
      return;
    }

    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    const elapsed = Math.max(Date.now() - touchStartTime.current, 1);
    const velocity = Math.abs(dx) / elapsed;
    const width = getContainerWidth();

    touchStartX.current = null;
    touchStartY.current = null;
    touchStartTime.current = 0;
    setIsDragging(false);

    const isHorizontal = Math.abs(dx) > Math.abs(dy) * 1.28;
    const passedDistance = Math.abs(dx) > width * 0.28;
    const passedIntent = Math.abs(dx) > width * 0.15 && velocity > 0.48;

    if (isHorizontal && (passedDistance || passedIntent)) {
      if (dx < 0 && activeIndex === 0) {
        setTab('signed');
        scrollPageToTop();
      } else if (dx > 0 && activeIndex === 1) {
        setTab('pending');
        scrollPageToTop();
      }
    }

    setDragPx(0);
  };

  const renderContractPane = (items, paneId) => (
    <div
      style={{
        flex: '0 0 50%',
        width: '50%',
        minWidth: 0,
        boxSizing: 'border-box',
        padding: '0 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
      }}
    >
      {items.length === 0 ? (
        <div style={{ width: '100%', maxWidth: 398, boxSizing: 'border-box' }}>
          <PremiumEmptyState
            icon={paneId === 'pending' ? '⏳' : '📄'}
            title={
              paneId === 'pending' ? 'No pending deals' : 'No signed deals yet'
            }
            description={
              paneId === 'pending'
                ? 'Cria uma proposta para acompanhar negociações, fees e próximos placements.'
                : 'Quando fechares um contrato, ele entra aqui e passa a contar para o objetivo de Agent Fees.'
            }
            cta="+ Novo contrato"
            onAction={onAdd}
          />
        </div>
      ) : (
        items.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 398,
              boxSizing: 'border-box',
            }}
          >
            <PlayerCard
              p={p}
              onEdit={onEdit}
              onDelete={onDelete}
              onProfile={onProfile}
            />
            {isPendingContract(p) && (
              <button
                onClick={() => onToggleStatus && onToggleStatus(p.id)}
                style={{
                  width: '100%',
                  margin: '-5px 0 14px',
                  padding: '9px 10px',
                  background: `${HT_ORANGE}12`,
                  border: `1px solid ${HT_ORANGE}35`,
                  borderRadius: 12,
                  color: HT_ORANGE,
                  fontWeight: 900,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                ⏳ Mover para assinados
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );

  const tabButton = (id, label, count) => (
    <button
      onClick={() => switchContractTab(id)}
      style={{
        flex: 1,
        border: 'none',
        borderRadius: 12,
        padding: '10px 8px',
        background: tab === id ? HT_ORANGE : 'transparent',
        color: tab === id ? '#fff' : HT_MUTED,
        fontWeight: 900,
        fontSize: 13,
        cursor: 'pointer',
      }}
    >
      {label} <span style={{ opacity: 0.8 }}>({count})</span>
    </button>
  );

  return (
    <div
      style={{ padding: '0 0 220px', touchAction: 'pan-y', overflow: 'hidden' }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 14,
          padding: '0 16px',
        }}
      >
        <div>
          <SectionTitle icon="📄" title="Contratos" />
          {overdue.length > 0 && (
            <div style={{ marginTop: 10, background: '#FFF7ED', border: `1px solid ${HT_ORANGE}35`, color: HT_ORANGE, borderRadius: 12, padding: '10px 12px', fontSize: 12, fontWeight: 900 }}>
              {overdue[0].nome} — Pending contract for {daysPending(overdue[0])} days
              {overdue.length > 1 ? ` · +${overdue.length - 1}` : ''}
            </div>
          )}
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            {filtered.length} contrato{filtered.length !== 1 ? 's' : ''} ·{' '}
            {signed.length} assinado{signed.length !== 1 ? 's' : ''}
          </div>
        </div>
        <button
          onClick={onAdd}
          style={{
            background: HT_ORANGE,
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontWeight: 800,
            fontSize: 13,
            padding: '10px 16px',
            cursor: 'pointer',
          }}
        >
          + Contrato
        </button>
      </div>

      <div style={{ padding: '0 16px', marginBottom: 14 }}>
        <div
          style={{
            display: 'flex',
            gap: 6,
            background: HT_CARD,
            border: `1px solid ${HT_BORDER}`,
            borderRadius: 16,
            padding: 5,
            boxShadow: '0 8px 20px rgba(17,24,39,0.04)',
          }}
        >
          {tabButton('pending', '⏳ Pendentes', pending.length)}
          {tabButton('signed', 'Assinados', signed.length)}
        </div>
      </div>

      <div ref={containerRef} style={{ width: '100%', overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            width: '200%',
            transform: `translate3d(calc(${
              -activeIndex * 50
            }% + ${dragPx}px), 0, 0)`,
            transition: isDragging
              ? 'none'
              : 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
            willChange: 'transform',
          }}
        >
          {renderContractPane(pending, 'pending')}
          {renderContractPane(signed, 'signed')}
        </div>
      </div>
    </div>
  );
}

function RosterModal({ athlete, onSave, onClose, title }) {
  const [form, setForm] = useState(
    athlete || { id: null, nome: '', posicao: '', highlights: '' }
  );
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.nome.trim()) {
      alert('Coloca o nome do jogador.');
      return;
    }
    onSave({
      ...form,
      id: form.id || uid(),
      nome: form.nome.trim(),
      posicao: form.posicao.trim(),
      highlights: form.highlights || '',
    });
  };

  const inp = {
    width: '100%',
    boxSizing: 'border-box',
    background: HT_SOFT,
    border: `1px solid ${HT_BORDER}`,
    borderRadius: 12,
    padding: '12px 13px',
    fontSize: 16,
    color: HT_TEXT,
    outline: 'none',
  };
  const lbl = {
    display: 'block',
    color: HT_MUTED,
    fontSize: 11,
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 6,
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 20000,
        background: 'rgba(17,24,39,0.42)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: '22px 22px 0 0',
          padding: '24px 24px 0',
          width: '100%',
          maxWidth: 520,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 -18px 45px rgba(17,24,39,0.16)',
          paddingBottom: 'calc(18px + env(safe-area-inset-bottom, 0px))',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            width: 40,
            height: 4,
            background: '#D1D5DB',
            borderRadius: 2,
            margin: '0 auto 22px',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <PlayerAvatar player={{ nome: form.nome || 'Jogador' }} size={72} />
          <div>
            <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 18 }}>
              {athlete?.id
                ? `Editar — ${title || 'Jogador'}`
                : `Novo — ${title || 'Jogador'}`}
            </div>
            <div style={{ color: HT_MUTED, fontSize: 12, marginTop: 4 }}>
              {form.posicao || 'Posição não definida'}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 13 }}>
          <div>
            <label style={lbl}>Nome do jogador</label>
            <input
              value={form.nome}
              onChange={(e) => set('nome', e.target.value)}
              placeholder="Ex: Norman Domingos"
              style={inp}
            />
          </div>
          <div>
            <label style={lbl}>Posição</label>
            <select
              value={form.posicao}
              onChange={(e) => set('posicao', e.target.value)}
              style={{ ...inp, appearance: 'none' }}
            >
              <option value="">Selecionar posição...</option>
              <option value="Point Guard">Point Guard</option>
              <option value="Shooting Guard">Shooting Guard</option>
              <option value="Small Forward">Small Forward</option>
              <option value="Power Forward">Power Forward</option>
              <option value="Center">Center</option>
              <option value="Combo Guard">Combo Guard</option>
              <option value="Forward">Forward</option>
            </select>
          </div>

          <div>
            <label style={lbl}>🎬 Highlights (YouTube)</label>
            <input
              value={form.highlights || ''}
              onChange={(e) => set('highlights', e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              style={inp}
            />
            {form.highlights && (
              <div
                style={{
                  color: HT_MUTED,
                  fontSize: 11,
                  marginTop: 6,
                  fontWeight: 650,
                }}
              >
                O vídeo aparece no perfil do jogador.
              </div>
            )}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 10,
            marginTop: 22,
            position: 'sticky',
            bottom: 0,
            zIndex: 5,
            background: HT_CARD,
            padding: '12px 0 calc(18px + env(safe-area-inset-bottom, 0px))',
            borderTop: `1px solid ${HT_BORDER}`,
          }}
        >
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: 13,
              background: '#FFFFFF',
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 12,
              color: HT_MUTED,
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 2,
              padding: 13,
              background: HT_ORANGE,
              border: 'none',
              borderRadius: 12,
              color: '#fff',
              fontWeight: 900,
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 10px 22px rgba(232,80,10,0.20)',
            }}
          >
            Guardar Jogador
          </button>
        </div>
      </div>
    </div>
  );
}

function RosterCard({ athlete, onEdit, onDelete, onProfile }) {
  return (
    <div
      style={{
        background: HT_CARD,
        border: `1px solid ${HT_BORDER}`,
        borderRadius: 18,
        padding: 14,
        marginBottom: 10,
        boxShadow: '0 10px 24px rgba(17,24,39,0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={() => onProfile && onProfile(athlete)}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
          }}
        >
          <PlayerAvatar player={athlete} size={44} />
        </button>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
          }}
          onClick={() => onProfile && onProfile(athlete)}
        >
          <div
            style={{
              color: HT_TEXT,
              fontWeight: 800,
              fontSize: 14,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              width: '100%',
              textAlign: 'left',
              lineHeight: 1.25,
            }}
          >
            {athlete.nome}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              gap: 6,
              marginTop: 2,
              width: '100%',
              textAlign: 'left',
            }}
          >
            <span
              style={{
                color: athlete.posicao ? HT_ORANGE : HT_MUTED,
                fontSize: 12,
                fontWeight: 700,
                textAlign: 'left',
              }}
            >
              {athlete.posicao || 'Sem posição'}
            </span>
          </div>
        </div>
        <button
          onClick={() => onEdit(athlete)}
          style={{
            background: HT_SOFT,
            border: `1px solid ${HT_BORDER}`,
            borderRadius: 10,
            padding: '8px 10px',
            color: HT_TEXT,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(athlete.id)}
          style={{
            background: '#fee2e2',
            border: '1px solid #fecaca',
            borderRadius: 10,
            padding: '8px 10px',
            color: '#dc2626',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}

function PlayersSection({
  roster,
  search,
  onAddRoster,
  onEditRoster,
  onDeleteRoster,
  onProfile,
}) {
  const q = normalizeText(search || '');
  const sortedRoster = sortByName(
    roster.filter(
      (a) =>
        !q ||
        normalizeText(a.nome).includes(q) ||
        normalizeText(a.posicao || '').includes(q)
    )
  );

  return (
    <div style={{ padding: '0 16px 220px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <div>
          <SectionTitle icon="🏀" title="Jogadores" />
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            Lista completa · {sortedRoster.length} de {roster.length} jogadores
          </div>
        </div>
        <button
          onClick={onAddRoster}
          style={{
            background: HT_ORANGE,
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontWeight: 800,
            fontSize: 13,
            padding: '10px 16px',
            cursor: 'pointer',
          }}
        >
          + Jogador
        </button>
      </div>
      <div style={{ marginBottom: 22 }}>
        {sortedRoster.length === 0 ? (
          <PremiumEmptyState
            icon="🏀"
            title={search ? 'No players found' : 'Build your roster'}
            description={
              search
                ? 'Ajusta a pesquisa ou limpa o filtro para voltar à lista completa.'
                : 'Adiciona atletas para começar a gerir perfis, contratos, media e placements.'
            }
            cta={search ? null : '+ Add first athlete'}
            onAction={search ? null : onAddRoster}
          />
        ) : (
          sortedRoster.map((a) => (
            <RosterCard
              key={a.id}
              athlete={a}
              onEdit={onEditRoster}
              onDelete={onDeleteRoster}
              onProfile={onProfile}
            />
          ))
        )}
      </div>
    </div>
  );
}

// ─── ELITE TICKET SECTION ─────────────────────────────────────────────────────
function EliteSection({
  elite,
  search,
  onAddElite,
  onEditElite,
  onDeleteElite,
  onProfile,
}) {
  const q = normalizeText(search || '');
  const sorted = sortByName(
    elite.filter(
      (a) =>
        !q ||
        normalizeText(a.nome).includes(q) ||
        normalizeText(a.posicao || '').includes(q)
    )
  );
  return (
    <div style={{ padding: '0 0 100px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          padding: '0 16px',
        }}
      >
        <div>
          <SectionTitle icon="⭐" title="Elite Ticket" />
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            Lista completa · {sorted.length} de {elite.length} jogador
            {elite.length !== 1 ? 'es' : ''}
          </div>
        </div>
        <button
          onClick={onAddElite}
          style={{
            background: HT_ORANGE,
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontWeight: 800,
            fontSize: 13,
            padding: '10px 16px',
            cursor: 'pointer',
          }}
        >
          + Jogador
        </button>
      </div>
      <div style={{ padding: '0 16px' }}>
        {sorted.length === 0 ? (
          <PremiumEmptyState
            icon="⭐"
            title={
              search ? 'No elite players found' : 'Curate your Elite Ticket'
            }
            description={
              search
                ? 'Tenta outro nome ou posição para encontrar atletas nesta shortlist.'
                : 'Constrói uma shortlist premium com os atletas de maior prioridade.'
            }
            cta={search ? null : '+ Add elite player'}
            onAction={search ? null : onAddElite}
          />
        ) : (
          sorted.map((a) => (
            <RosterCard
              key={a.id}
              athlete={a}
              onEdit={onEditElite}
              onDelete={onDeleteElite}
              onProfile={onProfile}
            />
          ))
        )}
      </div>
    </div>
  );
}


// ─── JOGADORES + ELITE COM SWIPE ─────────────────────────────────────────────
function PlayersEliteSection({
  roster,
  elite,
  search,
  onAddRoster,
  onEditRoster,
  onDeleteRoster,
  onAddElite,
  onEditElite,
  onDeleteElite,
  onProfile,
}) {
  const [tab, setTab] = useState('players');
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const containerRef = useRef(null);
  const q = normalizeText(search || '');
  const activeIndex = tab === 'players' ? 0 : 1;

  const eliteNames = new Set(elite.map((a) => normalizeText(a.nome)));

  const filterAthletes = (items, excludeElite = false) =>
    sortByName(
      items.filter(
        (a) =>
          (!excludeElite || !eliteNames.has(normalizeText(a.nome))) &&
          (!q ||
            normalizeText(a.nome).includes(q) ||
            normalizeText(a.posicao || '').includes(q))
      )
    );

  const sortedRoster = filterAthletes(roster, true);
  const sortedElite = filterAthletes(elite);

  const scrollPageToTop = () => {
    if (typeof window === 'undefined') return;
    requestAnimationFrame(() => {
      window.scrollTo?.({ top: 0, behavior: 'smooth' });
      // scroll the flex content area if it's the scroll host
      const scrollHost = document.querySelector('[data-scroll-host]');
      if (scrollHost) scrollHost.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setDragPx(0);
    scrollPageToTop();
  };

  const width = () => containerRef.current?.clientWidth || window.innerWidth || 390;
  const onTouchStart = (e) => {
    const t = e.touches?.[0];
    if (!t) return;
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
    setIsDragging(true);
    setDragPx(0);
  };
  const onTouchMove = (e) => {
    const t = e.touches?.[0];
    if (!t || touchStartX.current === null || touchStartY.current === null) return;
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    if (Math.abs(dy) > Math.abs(dx) * 1.12) return;
    const blocked = (activeIndex === 0 && dx > 0) || (activeIndex === 1 && dx < 0);
    setDragPx(blocked ? dx * 0.22 : dx * 0.82);
  };
  const onTouchEnd = (e) => {
    const t = e.changedTouches?.[0];
    if (!t || touchStartX.current === null || touchStartY.current === null) {
      setIsDragging(false); setDragPx(0); return;
    }
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    setIsDragging(false);
    if (Math.abs(dx) > Math.abs(dy) * 1.25 && Math.abs(dx) > width() * 0.24) {
      if (dx < 0 && activeIndex === 0) setTab('elite');
      if (dx > 0 && activeIndex === 1) setTab('players');
      scrollPageToTop();
    }
    setDragPx(0);
  };

  const pane = (items, kind) => (
    <div style={{ flex: '0 0 50%', width: '50%', minWidth: 0, padding: '0 16px', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div>
          <SectionTitle icon={kind === 'players' ? '🏀' : '⭐'} title={kind === 'players' ? 'Jogadores' : 'Elite Ticket'} />
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            {items.length} de {kind === 'players' ? roster.length : elite.length} jogador{items.length !== 1 ? 'es' : ''}
          </div>
        </div>
        <button
          onClick={kind === 'players' ? onAddRoster : onAddElite}
          style={{ background: HT_ORANGE, border: 'none', borderRadius: 12, color: '#fff', fontWeight: 800, fontSize: 13, padding: '10px 14px', cursor: 'pointer' }}
        >
          + Jogador
        </button>
      </div>
      {items.length === 0 ? (
        <PremiumEmptyState
          icon={kind === 'players' ? '🏀' : '⭐'}
          title={search ? 'Sem resultados' : kind === 'players' ? 'Build your roster' : 'Curate your Elite Ticket'}
          description={search ? 'Ajusta a pesquisa ou limpa o filtro.' : kind === 'players' ? 'Adiciona atletas para gerir perfis e placements.' : 'Constrói a shortlist premium.'}
          cta={search ? null : '+ Add player'}
          onAction={search ? null : kind === 'players' ? onAddRoster : onAddElite}
        />
      ) : (
        items.map((a) => (
          <RosterCard
            key={a.id}
            athlete={a}
            onEdit={kind === 'players' ? onEditRoster : onEditElite}
            onDelete={kind === 'players' ? onDeleteRoster : onDeleteElite}
            onProfile={onProfile}
          />
        ))
      )}
    </div>
  );

  return (
    <div style={{ padding: '0 0 220px', width: '100%', overflowX: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '0 16px 16px' }}>
        <button onClick={() => switchTab('players')} style={{ background: tab === 'players' ? HT_ORANGE : HT_CARD, color: tab === 'players' ? '#fff' : HT_TEXT, border: `1px solid ${tab === 'players' ? HT_ORANGE : HT_BORDER}`, borderRadius: 999, padding: '10px 12px', fontWeight: 900 }}>
          Jogadores
        </button>
        <button onClick={() => switchTab('elite')} style={{ background: tab === 'elite' ? HT_ORANGE : HT_CARD, color: tab === 'elite' ? '#fff' : HT_TEXT, border: `1px solid ${tab === 'elite' ? HT_ORANGE : HT_BORDER}`, borderRadius: 999, padding: '10px 12px', fontWeight: 900 }}>
          Elite
        </button>
      </div>
      <div ref={containerRef} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} style={{ overflow: 'hidden', width: '100%' }}>
        <div style={{ display: 'flex', width: '200%', transform: `translateX(calc(${-activeIndex * 50}% + ${dragPx}px))`, transition: isDragging ? 'none' : 'transform 0.24s ease' }}>
          {pane(sortedRoster, 'players')}
          {pane(sortedElite, 'elite')}
        </div>
      </div>
    </div>
  );
}

// ─── PIPELINE ────────────────────────────────────────────────────────────────
function PipelineSection({ pipeline, roster, elite, onAddClub, onEditClub, onDeleteClub, onCreateContract }) {
  const visible = pipeline
    .filter((club) => !club.archived || (club.reviewingPlayers || []).length > 0)
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt', { sensitivity: 'base' }));
  return (
    <div style={{ padding: '0 16px 220px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <SectionTitle icon="🏟️" title="Pipeline" />
          <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 2 }}>
            {visible.length} clubes ativos
          </div>
        </div>
        <button onClick={onAddClub} style={{ background: HT_ORANGE, border: 'none', borderRadius: 12, color: '#fff', fontWeight: 800, fontSize: 13, padding: '10px 14px', cursor: 'pointer' }}>
          + Clube
        </button>
      </div>
      {visible.length === 0 ? (
        <PremiumEmptyState icon="🏟️" title="Sem clubes ativos" description="Adiciona clubes com jogadores em revisão para acompanhar oportunidades reais." cta="+ Add club" onAction={onAddClub} />
      ) : (
        visible.map((club) => (
          <div key={club.id} style={{ background: HT_CARD, border: `1px solid ${HT_BORDER}`, borderRadius: 18, padding: 16, marginBottom: 14, boxShadow: '0 12px 28px rgba(17,24,39,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ color: HT_TEXT, fontWeight: 900, fontSize: 17, textAlign: 'center', width: '100%' }}>{club.nome}</div>
                <div style={{ color: HT_MUTED, fontSize: 12, marginTop: 4, textAlign: 'left' }}>{club.country ? getCountryCode(club.country) : 'Country'} · {club.division || 'Division'}</div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <button onClick={() => onEditClub(club)} style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 10, padding: '8px 9px' }}>✎</button>
                <button onClick={() => onDeleteClub(club.id)} style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 10, padding: '8px 9px' }}>🗑</button>
              </div>
            </div>
            <div style={{ marginTop: 12, padding: 12, background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 12 }}>
              <div style={{ color: HT_MUTED, fontSize: 11, fontWeight: 900, textTransform: 'uppercase' }}>Procura</div>
              <div style={{ color: HT_TEXT, fontWeight: 700, fontSize: 13, marginTop: 4 }}>{club.lookingFor || '—'}</div>
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ color: HT_MUTED, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', marginBottom: 8 }}>Jogadores em revisão</div>
              {(club.reviewingPlayers || []).map((p) => (
                <div key={`${club.id}-${p.id || p.nome}`} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderTop: `1px solid ${HT_BORDER}` }}>
                  <PlayerAvatar player={p} size={34} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: HT_TEXT, fontWeight: 800, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.nome}</div>
                    <div style={{ color: HT_MUTED, fontSize: 11 }}>{p.posicao || 'Position —'}</div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => onCreateContract(club)} style={{ width: '100%', marginTop: 14, background: HT_ORANGE, border: 'none', borderRadius: 13, color: '#fff', fontWeight: 900, padding: '12px 14px', cursor: 'pointer' }}>
              Criar contrato
            </button>
          </div>
        ))
      )}
    </div>
  );
}

function PipelineClubModal({ club, roster, elite, onSave, onClose }) {
  const allPlayers = sortByName([...roster, ...elite]);
  const [form, setForm] = useState(
    club || {
      nome: '',
      country: '',
      cidade: '',
      division: '',
      lookingFor: '',
      reviewingPlayers: [],
      archived: false,
    }
  );
  const [leagueSearch, setLeagueSearch] = useState('');
  const [playerSearch, setPlayerSearch] = useState('');
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const updateClubCity = (value) => {
    const autoCountry = getCountryForCity(value);
    setForm((f) => {
      const nextCountry = autoCountry || f.country;
      const countryChanged = autoCountry && autoCountry !== f.country;
      return {
        ...f,
        cidade: value,
        country: nextCountry,
        division: countryChanged ? '' : f.division,
      };
    });
    if (autoCountry) setLeagueSearch('');
  };

  const autofillClubCountryFromCity = async () => {
    if (!form.cidade) return;
    const localCountry = getCountryForCity(form.cidade);
    if (localCountry) {
      setForm((f) => ({
        ...f,
        country: localCountry,
        division: localCountry !== f.country ? '' : f.division,
      }));
      setLeagueSearch('');
      return;
    }
    const resolved = await resolveCityCoords(form.cidade, '');
    if (resolved?.pais) {
      const resolvedCountry = getCountryCode(resolved.pais);
      setForm((f) => ({
        ...f,
        country: resolvedCountry,
        division: resolvedCountry !== f.country ? '' : f.division,
      }));
      setLeagueSearch('');
    }
  };

  const selectedNames = new Set(
    (form.reviewingPlayers || []).map((p) => normalizeText(p.nome))
  );

  const selectedNeeds = (form.lookingFor || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

  const countryLeagues = getLeagueDivisionsForCountry(form.country);
  const leagues = countryLeagues.filter((l) =>
    normalizeText(l).includes(normalizeText(leagueSearch))
  );

  const filteredPlayers = allPlayers
    .filter((a) =>
      !playerSearch ||
      normalizeText(a.nome).includes(normalizeText(playerSearch)) ||
      normalizeText(a.posicao || '').includes(normalizeText(playerSearch))
    )
    .slice(0, 60);

  const toggleNeed = (position) => {
    if (!position) return;
    setForm((f) => {
      const current = (f.lookingFor || '')
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean);
      const exists = current.some((x) => normalizeText(x) === normalizeText(position));
      const next = exists
        ? current.filter((x) => normalizeText(x) !== normalizeText(position))
        : [...current, position];
      return { ...f, lookingFor: next.join(', ') };
    });
  };

  const togglePlayer = (athlete) => {
    setForm((f) => {
      const exists = (f.reviewingPlayers || []).some(
        (p) => normalizeText(p.nome) === normalizeText(athlete.nome)
      );
      return {
        ...f,
        reviewingPlayers: exists
          ? f.reviewingPlayers.filter(
              (p) => normalizeText(p.nome) !== normalizeText(athlete.nome)
            )
          : [
              ...(f.reviewingPlayers || []),
              {
                id: athlete.id,
                nome: athlete.nome,
                posicao: athlete.posicao || '',
                highlights: athlete.highlights || '',
              },
            ],
      };
    });
  };

  const save = () => {
    if (!form.nome) {
      alert('Preenche o nome do clube.');
      return;
    }
    onSave({
      ...form,
      id: form.id || uid(),
      reviewingPlayers: form.reviewingPlayers || [],
      // Clubes criados/editados ficam visíveis mesmo que ainda não tenham jogadores.
      // Só ficam ocultos quando o fluxo Pipeline → Contrato esvazia a revisão.
      archived: false,
    });
  };

  const inp = {
    width: '100%',
    boxSizing: 'border-box',
    background: HT_SOFT,
    border: `1px solid ${HT_BORDER}`,
    borderRadius: 10,
    padding: '11px 12px',
    fontSize: 16,
    color: HT_TEXT,
    outline: 'none',
  };
  const lbl = {
    display: 'block',
    color: HT_MUTED,
    fontSize: 11,
    fontWeight: 900,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 5,
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 20000,
        background: 'rgba(17,24,39,0.42)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: HT_CARD,
          border: `1px solid ${HT_BORDER}`,
          borderRadius: '20px 20px 0 0',
          padding: '24px',
          width: '100%',
          maxWidth: 520,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxSizing: 'border-box',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            width: 40,
            height: 4,
            background: '#D1D5DB',
            borderRadius: 2,
            margin: '0 auto 22px',
          }}
        />
        <SectionTitle icon="🏟️" title={club?.id ? 'Editar Clube' : 'Novo Clube'} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginTop: 18 }}>
          <div>
            <label style={lbl}>Club name</label>
            <input
              value={form.nome}
              onChange={(e) => set('nome', e.target.value)}
              style={inp}
              placeholder="FC Porto"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 76px', gap: 8, alignItems: 'end' }}>
            <div>
              <label style={lbl}>City</label>
              <input
                value={form.cidade}
                onChange={(e) => updateClubCity(e.target.value)}
                onBlur={autofillClubCountryFromCity}
                style={inp}
                placeholder="Madrid"
              />
            </div>
            <div>
              <label style={lbl}>País</label>
              <input
                value={form.country}
                onChange={(e) => {
                  const nextCountry = getCountryCode(e.target.value);
                  setForm((f) => ({
                    ...f,
                    country: nextCountry,
                    division: nextCountry !== f.country ? '' : f.division,
                  }));
                  setLeagueSearch('');
                }}
                style={{ ...inp, textAlign: 'center', fontWeight: 900, letterSpacing: '0.08em', paddingLeft: 8, paddingRight: 8 }}
                placeholder="PT"
                maxLength={2}
                autoCapitalize="characters"
              />
            </div>
          </div>

          <div>
            <label style={lbl}>Division / League</label>
            <input
              value={leagueSearch}
              onChange={(e) => setLeagueSearch(e.target.value)}
              style={inp}
              placeholder={form.country ? (form.division || 'Pesquisar liga/divisão...') : 'Escreve o país primeiro...'}
            />
            {form.division && (
              <div style={{ color: HT_ORANGE, fontSize: 12, fontWeight: 900, marginTop: 6 }}>
                Selecionado: {form.division}
              </div>
            )}
            <div
              style={{
                maxHeight: 170,
                overflowY: 'auto',
                marginTop: 7,
                background: '#fff',
                border: `1px solid ${HT_BORDER}`,
                borderRadius: 12,
              }}
            >
              {leagues.length === 0 && (
                <div style={{ color: HT_MUTED, fontSize: 12, padding: 12 }}>
                  Sem ligas para este país. Usa Other / Custom League.
                </div>
              )}
              {leagues.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    set('division', l);
                    setLeagueSearch('');
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: form.division === l ? `${HT_ORANGE}14` : 'transparent',
                    border: 'none',
                    borderBottom: `1px solid ${HT_BORDER}`,
                    textAlign: 'left',
                    color: form.division === l ? HT_ORANGE : HT_TEXT,
                    fontWeight: 800,
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={lbl}>Needs</label>
            <select
              value=""
              onChange={(e) => toggleNeed(e.target.value)}
              style={inp}
            >
              <option value="">Selecionar posição...</option>
              {POSITION_OPTIONS.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {selectedNeeds.length === 0 ? (
                <span style={{ color: HT_MUTED, fontSize: 12 }}>Por assinalar</span>
              ) : (
                selectedNeeds.map((need) => (
                  <button
                    key={need}
                    type="button"
                    onClick={() => toggleNeed(need)}
                    style={{
                      background: `${HT_ORANGE}12`,
                      color: HT_ORANGE,
                      border: `1px solid ${HT_ORANGE}30`,
                      borderRadius: 999,
                      padding: '6px 9px',
                      fontSize: 12,
                      fontWeight: 900,
                    }}
                  >
                    {need} ×
                  </button>
                ))
              )}
            </div>
          </div>

          <div>
            <label style={lbl}>Jogadores em revisão</label>
            <input
              value={playerSearch}
              onChange={(e) => setPlayerSearch(e.target.value)}
              style={inp}
              placeholder="Escrever nome ou posição..."
            />
            <div
              style={{
                maxHeight: 230,
                overflowY: 'auto',
                background: '#fff',
                border: `1px solid ${HT_BORDER}`,
                borderRadius: 12,
                marginTop: 7,
              }}
            >
              {filteredPlayers.length === 0 ? (
                <div style={{ padding: 12, color: HT_MUTED, fontSize: 13 }}>
                  Sem jogadores encontrados.
                </div>
              ) : (
                filteredPlayers.map((a) => {
                  const checked = selectedNames.has(normalizeText(a.nome));
                  return (
                    <button
                      key={`${a.id}-${a.nome}`}
                      type="button"
                      onClick={() => togglePlayer(a)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '10px 12px',
                        background: checked ? `${HT_ORANGE}10` : 'transparent',
                        border: 'none',
                        borderBottom: `1px solid ${HT_BORDER}`,
                        textAlign: 'left',
                      }}
                    >
                      <span>{checked ? '✅' : '○'}</span>
                      <span style={{ color: HT_TEXT, fontWeight: 800, flex: 1, minWidth: 0 }}>
                        {a.nome}
                      </span>
                      <span style={{ color: HT_MUTED, fontSize: 12 }}>{a.posicao || ''}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
          <button
            type="button"
            onClick={onClose}
            style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 12, padding: 12, fontWeight: 900 }}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={save}
            style={{ background: HT_ORANGE, border: 'none', color: '#fff', borderRadius: 12, padding: 12, fontWeight: 900 }}
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

function PipelineContractModal({ club, onConfirm, onClose }) {
  const [playerKey, setPlayerKey] = useState('');
  const [salario, setSalario] = useState('');
  const [duracaoEpoca, setDuracaoEpoca] = useState('');
  const [moeda, setMoeda] = useState('EUR');
  const [clubPays, setClubPays] = useState(true);
  const agentFee = clubPays ? calculateAgentFee(salario, duracaoEpoca) : 0;
  const players = club?.reviewingPlayers || [];
  const selected = players.find((p) => `${p.id || p.nome}` === playerKey);
  const confirm = () => {
    if (!selected || !salario || !duracaoEpoca) { alert('Escolhe jogador, salário e duração da época.'); return; }
    onConfirm(club, selected, { salario: parseFloat(salario), duracaoEpoca: parseFloat(duracaoEpoca), valor: agentFee, clubPaysAgentFee: clubPays, moeda });
  };
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 20000, background: 'rgba(17,24,39,0.42)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }} onClick={onClose}>
      <div style={{ background: HT_CARD, border: `1px solid ${HT_BORDER}`, borderRadius: '20px 20px 0 0', padding: 24, width: '100%', maxWidth: 520, boxSizing: 'border-box' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ width: 40, height: 4, background: '#D1D5DB', borderRadius: 2, margin: '0 auto 22px' }} />
        <SectionTitle icon="📄" title="Criar contrato" />
        <div style={{ color: HT_MUTED, fontSize: 13, marginTop: 6 }}>{club?.nome} · {club?.division}</div>
        <div style={{ marginTop: 18 }}>
          <label style={{ color: HT_MUTED, fontSize: 11, fontWeight: 900, textTransform: 'uppercase' }}>Qual jogador vai avançar?</label>
          <select value={playerKey} onChange={(e) => setPlayerKey(e.target.value)} style={{ width: '100%', marginTop: 6, background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 10, padding: 12, fontSize: 16 }}>
            <option value="">Selecionar jogador...</option>
            {players.map((p) => <option key={`${p.id || p.nome}`} value={`${p.id || p.nome}`}>{p.nome}</option>)}
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <input value={salario} onChange={(e) => setSalario(e.target.value)} placeholder="Salário" type="number" style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 10, padding: 12, fontSize: 16 }} />
          <input value={duracaoEpoca} onChange={(e) => setDuracaoEpoca(e.target.value)} placeholder="Duração da Época" type="number" style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 10, padding: 12, fontSize: 16 }} />
        </div>
        {/* Checkbox clube paga fee */}
        <div
          onClick={() => setClubPays((v) => !v)}
          style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 13, border: `1.5px solid ${clubPays ? HT_ORANGE : HT_BORDER}`, background: clubPays ? `${HT_ORANGE}12` : HT_SOFT, cursor: 'pointer', marginTop: 12, userSelect: 'none' }}
        >
          <div style={{ width: 22, height: 22, borderRadius: 7, border: `2px solid ${clubPays ? HT_ORANGE : '#CBD5E1'}`, background: clubPays ? HT_ORANGE : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {clubPays && <svg width="13" height="13" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          </div>
          <div>
            <div style={{ color: clubPays ? HT_ORANGE : HT_TEXT, fontWeight: 800, fontSize: 14 }}>Clube paga Agent Fee</div>
            <div style={{ color: HT_MUTED, fontSize: 11, marginTop: 2 }}>{clubPays ? 'Fee calculada automaticamente (10%)' : 'Agent fee = 0'}</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: 10, marginTop: 10 }}>
          <input value={fmt(agentFee, moeda)} readOnly placeholder="Agent fee" style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 10, padding: 12, fontSize: 16, fontWeight: 900, color: clubPays ? HT_ORANGE : HT_MUTED, opacity: clubPays ? 1 : 0.5 }} />
          <select value={moeda} onChange={(e) => setMoeda(e.target.value)} style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 10, padding: 12, fontSize: 16 }}><option>EUR</option><option>USD</option></select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
          <button onClick={onClose} style={{ background: HT_SOFT, border: `1px solid ${HT_BORDER}`, borderRadius: 12, padding: 12, fontWeight: 900 }}>Cancelar</button>
          <button onClick={confirm} style={{ background: HT_ORANGE, border: 'none', color: '#fff', borderRadius: 12, padding: 12, fontWeight: 900 }}>Criar pendente</button>
        </div>
      </div>
    </div>
  );
}

// ─── PERSISTÊNCIA LOCAL ───────────────────────────────────────────────────────
// Aumenta este número quando quiseres forçar dados novos e limpar o localStorage.
const STORAGE_VERSION = 1;
const STORAGE_KEY = 'hoopticket-app-state';

const getInitialState = () => {
  const defaults = {
    players: DEMO_PLAYERS,
    roster: sortByName(DEMO_ROSTER),
    elite: sortByName(DEMO_ELITE),
    pipeline: INITIAL_PIPELINE_CLUBS,
  };

  if (typeof window === 'undefined') return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const stored = JSON.parse(raw);
    if (stored?.version !== STORAGE_VERSION) {
      window.localStorage.removeItem(STORAGE_KEY);
      return defaults;
    }

    return {
      players: Array.isArray(stored.players)
        ? stored.players
        : defaults.players,
      roster: Array.isArray(stored.roster)
        ? sortByName(mergeRosterWithDefaults(stored.roster))
        : defaults.roster,
      elite: Array.isArray(stored.elite)
        ? sortByName(stored.elite)
        : defaults.elite,
      pipeline: Array.isArray(stored.pipeline) && stored.pipeline.length > 0 ? stored.pipeline : defaults.pipeline,
    };
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return defaults;
  }
};

// ─── NAV ICONS (SVG) ─────────────────────────────────────────────────────────
const NavIconOverview = ({ color = 'currentColor' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);
const NavIconContracts = ({ color = 'currentColor' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="12" y2="17" />
  </svg>
);
const NavIconMap = ({ color = 'currentColor' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const NavIconPipeline = ({ color = 'currentColor' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
const NavIconPlayers = ({ color = 'currentColor' }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

// ─── NAV + APP ────────────────────────────────────────────────────────────────
const NAV = [
  { id: 'overview',  Icon: NavIconOverview,  label: 'Geral' },
  { id: 'contracts', Icon: NavIconContracts, label: 'Contratos' },
  { id: 'map',       Icon: NavIconMap,       label: 'Mapa' },
  { id: 'pipeline',  Icon: NavIconPipeline,  label: 'Pipeline' },
  { id: 'players',   Icon: NavIconPlayers,   label: 'Jogadores' },
];

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  render() {
    if (this.state.error)
      return (
        <div
          style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
          <div
            style={{
              fontWeight: 800,
              fontSize: 18,
              color: '#111',
              marginBottom: 8,
            }}
          >
            Algo correu mal
          </div>
          <div style={{ color: '#6B7280', fontSize: 13, marginBottom: 20 }}>
            {this.state.error?.message}
          </div>
          <button
            onClick={() => this.setState({ error: null })}
            style={{
              background: '#E8500A',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              padding: '12px 24px',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Tentar de novo
          </button>
        </div>
      );
    return this.props.children;
  }
}

// ─── AUTENTICAÇÃO / HOMEPAGE ────────────────────────────────────────────────
const AUTH_USERS_KEY = 'hoopticket_users';
const AUTH_LAST_USER_KEY = 'hoopticket_last_user_name';

function authNormalizeName(name = '') {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

function getAuthUsers() {
  try {
    return JSON.parse(window.localStorage.getItem(AUTH_USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveAuthUsers(users) {
  window.localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function generateAuthId() {
  return 'HT-' + Math.floor(100000 + Math.random() * 900000);
}

function AuthPinBoxes({ value, onChange, length = 6 }) {
  const inputRef = useRef(null);
  const digits = Array.from({ length }, (_, index) => value[index] || '');

  function update(nextValue) {
    onChange(nextValue.replace(/\D/g, '').slice(0, length));
  }

  return (
    <div style={authStyles.pinWrap} onClick={() => inputRef.current?.focus()}>
      <input
        ref={inputRef}
        value={value}
        onChange={(event) => update(event.target.value)}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        style={authStyles.hiddenPinInput}
      />

      {digits.map((digit, index) => (
        <div
          key={index}
          className="auth-pin-box"
          style={{
            ...authStyles.pinBox,
            borderColor:
              value.length === index || digit ? HT_ORANGE : HT_BORDER,
            boxShadow:
              value.length === index
                ? '0 0 0 3px rgba(232,80,10,0.12)'
                : 'none',
          }}
        >
          {digit ? '•' : ''}
        </div>
      ))}
    </div>
  );
}

function AuthHomePage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [loginName, setLoginName] = useState(
    () => window.localStorage.getItem(AUTH_LAST_USER_KEY) || ''
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyHeight = document.body.style.height;
    const previousHtmlHeight = document.documentElement.style.height;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.height = '100dvh';
    document.documentElement.style.height = '100dvh';

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.height = previousBodyHeight;
      document.documentElement.style.height = previousHtmlHeight;
    };
  }, []);

  const cleanName = useMemo(() => name.trim().replace(/\s+/g, ' '), [name]);
  const cleanLoginName = useMemo(
    () => loginName.trim().replace(/\s+/g, ' '),
    [loginName]
  );
  const isEmailValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);
  const isPinValid = useMemo(() => /^\d{6}$/.test(pin), [pin]);
  const isConfirmPinValid = useMemo(
    () => confirmPin === pin && /^\d{6}$/.test(confirmPin),
    [confirmPin, pin]
  );

  function resetFeedback() {
    setMessage(null);
  }

  function login(event) {
    event.preventDefault();

    if (!cleanLoginName) {
      setMessage({ type: 'error', text: 'Escreve o teu nome.' });
      return;
    }

    if (!isPinValid) {
      setMessage({
        type: 'error',
        text: 'A palavra-passe tem de ter exatamente 6 dígitos.',
      });
      return;
    }

    const users = getAuthUsers();
    const user = users.find(
      (item) =>
        authNormalizeName(item.name || '') ===
          authNormalizeName(cleanLoginName) && item.pin === pin
    );

    if (!user) {
      setMessage({
        type: 'error',
        text: 'Nome ou palavra-passe incorretos neste navegador.',
      });
      return;
    }

    window.localStorage.setItem(AUTH_LAST_USER_KEY, user.name);
    setLoginName(user.name);
    setPin('');
    onLogin(user);
  }

  function createAccount(event) {
    event.preventDefault();

    if (cleanName.length < 2) {
      setMessage({
        type: 'error',
        text: 'Escolhe um nome com pelo menos 2 caracteres.',
      });
      return;
    }

    if (!isEmailValid) {
      setMessage({ type: 'error', text: 'Insere um e-mail válido.' });
      return;
    }

    if (!isPinValid) {
      setMessage({
        type: 'error',
        text: 'A palavra-passe tem de ter exatamente 6 dígitos.',
      });
      return;
    }

    if (!isConfirmPinValid) {
      setMessage({ type: 'error', text: 'As palavras-passe não coincidem.' });
      return;
    }

    const users = getAuthUsers();
    const nameExists = users.some(
      (user) =>
        authNormalizeName(user.name || '') === authNormalizeName(cleanName)
    );
    const emailExists = users.some(
      (user) => (user.email || '').toLowerCase() === email.toLowerCase()
    );

    if (nameExists) {
      setMessage({
        type: 'error',
        text: 'Este nome já existe neste navegador. Escolhe outro.',
      });
      return;
    }

    if (emailExists) {
      setMessage({
        type: 'error',
        text: 'Este e-mail já tem conta criada neste navegador.',
      });
      return;
    }

    let newId = generateAuthId();
    while (users.some((user) => user.id === newId)) {
      newId = generateAuthId();
    }

    saveAuthUsers([
      ...users,
      {
        id: newId,
        name: cleanName,
        email,
        pin,
        createdAt: new Date().toISOString(),
      },
    ]);

    window.localStorage.setItem(AUTH_LAST_USER_KEY, cleanName);
    setLoginName(cleanName);
    setName('');
    setEmail('');
    setPin('');
    setConfirmPin('');
    setMode('login');
    setMessage({
      type: 'success',
      text: 'Conta criada. Introduz a palavra-passe para entrar.',
    });
  }

  return (
    <main style={authStyles.page}>
      <style>{`
        @media (max-width: 520px) {
          .auth-card { max-width: 360px !important; padding: 30px 24px 24px !important; border-radius: 28px !important; }
          .auth-title { font-size: 23px !important; margin-bottom: 10px !important; }
          .auth-brand { font-size: 38px !important; }
        }
        @media (max-height: 740px) {
          .auth-card { padding: 24px 22px 20px !important; border-radius: 26px !important; }
          .auth-title { font-size: 22px !important; margin-bottom: 8px !important; }
          .auth-brand { font-size: 34px !important; }
          .auth-input-box { height: 48px !important; }
          .auth-pin-box { height: 42px !important; }
        }
        @media (max-height: 640px) {
          .auth-card { transform: scale(0.92); transform-origin: center; }
        }
      `}</style>

      <div style={authStyles.globe}>
        <div style={authStyles.globeLineA} />
        <div style={authStyles.globeLineB} />
        <span style={authStyles.dotOne} />
        <span style={authStyles.dotTwo} />
        <span style={authStyles.dotThree} />
      </div>

      <section className="auth-card" style={authStyles.card}>
        <div style={authStyles.brandHeader}>
          <div className="auth-brand" style={authStyles.brandText}>
            <span style={{ color: HT_ORANGE }}>HOOP</span>
            <span style={{ color: HT_TEXT }}>TICKET</span>
          </div>
          <div style={authStyles.dashboardText}>Painel do Agente</div>
        </div>

        {mode === 'create' && (
          <button
            type="button"
            onClick={() => {
              setMode('login');
              resetFeedback();
              setPin('');
              setConfirmPin('');
            }}
            style={authStyles.backButton}
            aria-label="Voltar"
          >
            ←
          </button>
        )}

        {mode === 'login' ? (
          <form onSubmit={login} style={authStyles.form}>
            <h1 className="auth-title" style={authStyles.title}>
              Entrar com o teu ID
            </h1>

            <label style={authStyles.label}>Nome</label>
            <div className="auth-input-box" style={authStyles.inputBox}>
              <span style={authStyles.inputIcon}>👤</span>
              <input
                value={loginName}
                onChange={(event) => setLoginName(event.target.value)}
                placeholder="O teu nome"
                style={authStyles.input}
              />
            </div>

            <div style={authStyles.pinIntro}>
              Palavra-passe
              <span style={authStyles.pinIntroMuted}>6 dígitos</span>
            </div>
            <AuthPinBoxes value={pin} onChange={setPin} />

            <button type="submit" style={authStyles.primaryButton}>
              Entrar
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('create');
                resetFeedback();
                setPin('');
                setConfirmPin('');
              }}
              style={authStyles.linkButton}
            >
              Não tens conta? Criar conta
            </button>
          </form>
        ) : (
          <form onSubmit={createAccount} style={authStyles.form}>
            <h1 className="auth-title" style={authStyles.title}>
              Criar conta
            </h1>

            <label style={authStyles.label}>Nome</label>
            <div className="auth-input-box" style={authStyles.inputBox}>
              <span style={authStyles.inputIcon}>👤</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Escolhe o teu nome"
                style={authStyles.input}
              />
            </div>

            <label style={authStyles.label}>E-mail</label>
            <div className="auth-input-box" style={authStyles.inputBox}>
              <span style={authStyles.inputIcon}>✉</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="E-mail"
                style={authStyles.input}
              />
            </div>

            <div style={authStyles.pinIntro}>
              Palavra-passe
              <span style={authStyles.pinIntroMuted}>6 dígitos</span>
            </div>
            <AuthPinBoxes value={pin} onChange={setPin} />

            <div style={authStyles.pinIntro}>
              Confirmar palavra-passe
              <span style={authStyles.pinIntroMuted}>6 dígitos</span>
            </div>
            <AuthPinBoxes value={confirmPin} onChange={setConfirmPin} />

            <button type="submit" style={authStyles.primaryButton}>
              Criar conta
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('login');
                resetFeedback();
              }}
              style={authStyles.linkButton}
            >
              Já tens conta? Entrar
            </button>
          </form>
        )}

        {message && (
          <div
            style={
              message.type === 'success'
                ? authStyles.successBox
                : authStyles.errorBox
            }
          >
            {message.text}
          </div>
        )}
      </section>
    </main>
  );
}

const authStyles = {
  page: {
    position: 'fixed',
    inset: 0,
    width: '100vw',
    height: '100dvh',
    minHeight: '100dvh',
    overflow: 'hidden',
    background:
      'linear-gradient(165deg, #F76A12 0%, #E8500A 44%, #F23805 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    padding: 18,
    fontFamily:
      'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  },
  globe: {
    position: 'absolute',
    width: 760,
    height: 430,
    left: '50%',
    bottom: -86,
    transform: 'translateX(-50%)',
    borderRadius: '50% 50% 0 0',
    opacity: 0.34,
    background:
      'radial-gradient(circle at 50% 65%, rgba(255,255,255,0.62) 1px, transparent 1.6px)',
    backgroundSize: '8px 8px',
    borderTop: '1px solid rgba(255,255,255,0.38)',
    pointerEvents: 'none',
  },
  globeLineA: {
    position: 'absolute',
    width: 620,
    height: 220,
    borderTop: '2px solid rgba(255,255,255,0.58)',
    borderRadius: '50%',
    left: 60,
    top: 124,
    transform: 'rotate(-18deg)',
  },
  globeLineB: {
    position: 'absolute',
    width: 540,
    height: 180,
    borderTop: '2px solid rgba(255,255,255,0.42)',
    borderRadius: '50%',
    left: 104,
    top: 190,
    transform: 'rotate(28deg)',
  },
  dotOne: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: 'white',
    left: 210,
    top: 142,
    boxShadow: '0 0 18px white',
  },
  dotTwo: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: 'white',
    left: 450,
    top: 184,
    boxShadow: '0 0 18px white',
  },
  dotThree: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: 'white',
    left: 334,
    top: 306,
    boxShadow: '0 0 18px white',
  },
  card: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: 385,
    maxHeight: 'calc(100dvh - 36px)',
    overflow: 'hidden',
    boxSizing: 'border-box',
    borderRadius: 34,
    background: 'rgba(255,252,247,0.97)',
    boxShadow: '0 26px 70px rgba(11,13,18,0.16)',
    padding: '32px 30px 26px',
    border: '1px solid rgba(255,255,255,0.78)',
  },
  brandHeader: {
    textAlign: 'center',
    marginBottom: 18,
  },
  logoWrap: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  brandText: {
    fontSize: 40,
    fontWeight: 950,
    letterSpacing: '-0.05em',
    lineHeight: 1,
  },
  dashboardText: {
    marginTop: 5,
    color: HT_MUTED,
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
  },
  backButton: {
    position: 'absolute',
    top: 22,
    left: 24,
    border: 'none',
    background: 'transparent',
    color: HT_ORANGE,
    fontSize: 30,
    lineHeight: 1,
    cursor: 'pointer',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  title: {
    margin: '0 0 10px',
    color: HT_TEXT,
    fontSize: 26,
    lineHeight: 1.12,
    letterSpacing: '-0.04em',
    fontWeight: 950,
  },
  label: {
    color: HT_TEXT,
    fontSize: 15,
    fontWeight: 750,
  },
  inputBox: {
    height: 54,
    display: 'flex',
    alignItems: 'center',
    gap: 11,
    background: '#FFFFFF',
    border: '1px solid ' + HT_BORDER,
    borderRadius: 13,
    padding: '0 14px',
    boxShadow: '0 8px 24px rgba(11,13,18,0.035)',
  },
  inputIcon: {
    color: HT_MUTED,
    fontSize: 17,
    width: 22,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    color: HT_TEXT,
    fontSize: 16,
    minWidth: 0,
  },
  pinIntro: {
    marginTop: 6,
    color: HT_TEXT,
    fontSize: 15,
    fontWeight: 750,
    display: 'flex',
    gap: 8,
    alignItems: 'baseline',
  },
  pinIntroMuted: {
    color: HT_MUTED,
    fontWeight: 500,
    fontSize: 13,
  },
  pinWrap: {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: 8,
    marginTop: 4,
    marginBottom: 8,
    position: 'relative',
  },
  hiddenPinInput: {
    position: 'absolute',
    opacity: 0,
    pointerEvents: 'none',
    width: 1,
    height: 1,
  },
  pinBox: {
    height: 48,
    borderRadius: 11,
    border: '1.7px solid ' + HT_BORDER,
    background: '#FFFFFF',
    color: HT_TEXT,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 25,
    fontWeight: 900,
    cursor: 'text',
    transition: '0.18s ease',
  },
  primaryButton: {
    border: 'none',
    background:
      'linear-gradient(135deg, #F76A12 0%, #E8500A 52%, #F23805 100%)',
    color: 'white',
    borderRadius: 13,
    padding: '14px 18px',
    fontSize: 17,
    fontWeight: 950,
    cursor: 'pointer',
    boxShadow: '0 14px 24px rgba(232,80,10,0.24)',
  },
  linkButton: {
    border: 'none',
    background: 'transparent',
    color: HT_ORANGE,
    fontSize: 15,
    fontWeight: 750,
    cursor: 'pointer',
    marginTop: 8,
  },
  successBox: {
    marginTop: 14,
    background: '#ECFDF5',
    color: '#047857',
    border: '1px solid #A7F3D0',
    borderRadius: 14,
    padding: 12,
    fontSize: 13,
    fontWeight: 800,
  },
  errorBox: {
    marginTop: 14,
    background: '#FEF2F2',
    color: '#B91C1C',
    border: '1px solid #FECACA',
    borderRadius: 14,
    padding: 12,
    fontSize: 13,
    fontWeight: 800,
  },
};

function DashboardApp() {
  const [section, setSection] = useState('overview');
  const [initialState] = useState(getInitialState);
  const [players, setPlayers] = useState(() => initialState.players);
  const [roster, setRoster] = useState(() => initialState.roster);

  // Injectar ícone HoopTicket no separador do browser / app
  useEffect(() => {
    const existing = document.querySelector("link[rel~='icon']");
    const link = existing || document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = `data:image/png;base64,${LOGO_B64}`;
    if (!existing) document.head.appendChild(link);
    // Apple touch icon para ecrã inicial iOS
    const appleLink =
      document.querySelector("link[rel='apple-touch-icon']") ||
      document.createElement('link');
    appleLink.rel = 'apple-touch-icon';
    appleLink.href = `data:image/png;base64,${LOGO_B64}`;
    if (!document.querySelector("link[rel='apple-touch-icon']"))
      document.head.appendChild(appleLink);
    document.title = 'HoopTicket';
  }, []);

  const [modal, setModal] = useState(null);
  const [rosterModal, setRosterModal] = useState(null);
  const [eliteModal, setEliteModal] = useState(null);
  const [pipelineModal, setPipelineModal] = useState(null);
  const [pipelineContractModal, setPipelineContractModal] = useState(null);
  const [profileModal, setProfileModal] = useState(null);
  const [elite, setElite] = useState(() => initialState.elite);
  const [pipeline, setPipeline] = useState(() => initialState.pipeline || []);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const canSearch = ['contracts', 'players'].includes(section);

  // Scroll inteligente: bloqueia scroll quando a página cabe no ecrã.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateScrollLock = () => {
      const el = document.documentElement;
      const body = document.body;
      const needsScroll = Math.max(el.scrollHeight, body.scrollHeight) > window.innerHeight + 2;
      body.style.overflowY = needsScroll ? 'auto' : 'hidden';
      el.style.overflowY = needsScroll ? 'auto' : 'hidden';
      body.style.overscrollBehaviorY = needsScroll ? 'auto' : 'none';
      el.style.overscrollBehaviorY = needsScroll ? 'auto' : 'none';
    };
    const t = setTimeout(updateScrollLock, 80);
    window.addEventListener('resize', updateScrollLock);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', updateScrollLock);
      document.body.style.overflowY = '';
      document.documentElement.style.overflowY = '';
      document.body.style.overscrollBehaviorY = '';
      document.documentElement.style.overscrollBehaviorY = '';
    };
  }, [section, players, roster, elite, pipeline, modal, rosterModal, eliteModal, pipelineModal, pipelineContractModal, profileModal, showSearch, search]);


  const contentScrollRef = useRef(null);
  const scrollAppToTop = () => {
    if (typeof window === 'undefined') return;
    requestAnimationFrame(() => {
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      const el = document.scrollingElement || document.documentElement || document.body;
      el.scrollTo?.({ top: 0, behavior: 'smooth' });
      window.scrollTo?.({ top: 0, behavior: 'smooth' });
    });
  };

  const closeAllOverlays = () => {
    setModal(null);
    setRosterModal(null);
    setEliteModal(null);
    setPipelineModal(null);
    setPipelineContractModal(null);
    setProfileModal(null);
  };

  const goToSection = (nextSection) => {
    closeAllOverlays();
    setSection(nextSection);
    setShowSearch(false);
    setSearch('');
    scrollAppToTop();
  };

  useEffect(() => {
    if (!canSearch) {
      setShowSearch(false);
      setSearch('');
    }
  }, [canSearch]);

  const getSearchPlaceholder = () => {
    if (section === 'contracts')
      return 'Pesquisar atleta, clube, país ou posição...';
    if (section === 'players') return 'Pesquisar jogador ou posição...';
    return 'Pesquisar...';
  };

  const getSearchResultCount = () => {
    const q = normalizeText(search || '');
    if (!q) return 0;
    if (section === 'contracts') return filtered.length;
    if (section === 'players') {
      return [...roster, ...elite].filter(
        (a) =>
          normalizeText(a.nome).includes(q) ||
          normalizeText(a.posicao || '').includes(q)
      ).length;
    }
    return 0;
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: STORAGE_VERSION,
        players,
        roster,
        elite,
        pipeline,
      })
    );
  }, [players, roster, elite, pipeline]);

  const filtered = useMemo(() => {
    const q = normalizeText(search || '');
    const result = !q
      ? players
      : players.filter(
          (p) =>
            normalizeText(p.nome).includes(q) ||
            normalizeText(p.pais).includes(q) ||
            normalizeText(p.clube || '').includes(q) ||
            normalizeText(p.posicao || '').includes(q)
        );
    return sortByName(result);
  }, [players, search]);

  const handleSave = (p) => {
    setPlayers((prev) => {
      const existing = prev.find((x) => x.id === p.id);
      const saved = {
        ...p,
        estado: p.estado || existing?.estado || 'pending',
        createdAt: existing?.createdAt || p.createdAt || Date.now(),
      };
      return sortByName(
        existing
          ? prev.map((x) => (x.id === p.id ? saved : x))
          : [...prev, saved]
      );
    });
    setModal(null);
  };
  const handleDelete = (id) =>
    setPlayers((prev) => prev.filter((x) => x.id !== id));
  const toggleContractStatus = (id) =>
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, estado: isPendingContract(p) ? 'signed' : 'pending' }
          : p
      )
    );
  const addRoster = () => setRosterModal({ mode: 'add' });
  const editRoster = (a) => setRosterModal({ mode: 'edit', athlete: a });
  const saveRoster = (a) => {
    setRoster((prev) =>
      sortByName(
        prev.find((x) => x.id === a.id)
          ? prev.map((x) => (x.id === a.id ? a : x))
          : [...prev, a]
      )
    );
    setRosterModal(null);
  };
  const deleteRoster = (id) =>
    setRoster((prev) => prev.filter((x) => x.id !== id));
  const addElite = () => setEliteModal({ mode: 'add' });
  const editElite = (a) => setEliteModal({ mode: 'edit', athlete: a });
  const saveElite = (a) => {
    setElite((prev) =>
      sortByName(
        prev.find((x) => x.id === a.id)
          ? prev.map((x) => (x.id === a.id ? a : x))
          : [...prev, a]
      )
    );
    setEliteModal(null);
  };
  const deleteElite = (id) =>
    setElite((prev) => prev.filter((x) => x.id !== id));
  const addPipelineClub = () => setPipelineModal({ mode: 'add' });
  const editPipelineClub = (club) => setPipelineModal({ mode: 'edit', club });
  const savePipelineClub = (club) => {
    setPipeline((prev) =>
      prev.find((x) => x.id === club.id)
        ? prev.map((x) => (x.id === club.id ? club : x))
        : [...prev, club]
    );
    setPipelineModal(null);
  };
  const deletePipelineClub = (id) =>
    setPipeline((prev) => prev.filter((x) => x.id !== id));
  const createPipelineContract = async (club, athlete, deal) => {
    const coords = club.cidade ? await resolveCityCoords(club.cidade, club.country) : null;
    const newContract = {
      id: uid(),
      nome: athlete.nome,
      posicao: athlete.posicao || '',
      clube: club.nome,
      cidade: coords?.cidade || club.cidade || '',
      pais: getCountryCode(club.country || coords?.pais || ''),
      lat: coords?.lat,
      lng: coords?.lng,
      salario: Number(deal.salario) || 0,
      duracaoEpoca: Number(deal.duracaoEpoca) || 0,
      valor: Number(deal.valor) || calculateAgentFee(deal.salario, deal.duracaoEpoca),
      moeda: deal.moeda || 'EUR',
      estado: 'pending',
      division: club.division || '',
      createdAt: Date.now(),
      highlights: athlete.highlights || '',
    };
    setPlayers((prev) => sortByName([...prev, newContract]));
    setPipeline((prev) =>
      prev.map((c) =>
        c.id === club.id
          ? {
              ...c,
              reviewingPlayers: (c.reviewingPlayers || []).filter(
                (p) => normalizeText(p.nome) !== normalizeText(athlete.nome)
              ),
              archived:
                (c.reviewingPlayers || []).filter(
                  (p) => normalizeText(p.nome) !== normalizeText(athlete.nome)
                ).length === 0,
            }
          : c
      )
    );
    setPipelineContractModal(null);
    setSection('contracts');
    setShowSearch(false);
    setSearch('');
    scrollAppToTop();
  };

  return (
    <div
      style={{
        background: HT_DARK,
        height: '100dvh',
        width: '100%',
        maxWidth: 430,
        margin: '0 auto',
        overflowX: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
      }}
    >
      {/* Header — posição fixa, largura sempre igual ao container */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          left: 0,
          right: 0,
          width: '100%',
          boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${HT_BORDER}`,
          boxShadow: '0 8px 24px rgba(17,24,39,0.04)',
          padding: '14px 18px',
          display: 'grid',
          gridTemplateColumns: '62px 1fr 62px',
          alignItems: 'center',
          columnGap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            minWidth: 62,
          }}
        >
          <HoopTicketLogo size={62} />
        </div>
        <div
          style={{ textAlign: 'center', justifySelf: 'center', minWidth: 0 }}
        >
          <div style={{ lineHeight: 1, whiteSpace: 'nowrap' }}>
            <span style={{ color: HT_ORANGE, fontWeight: 900, fontSize: 17 }}>
              HOOP
            </span>
            <span style={{ color: HT_TEXT, fontWeight: 900, fontSize: 17 }}>
              TICKET
            </span>
          </div>
          <div
            style={{
              color: HT_MUTED,
              fontSize: 10,
              marginTop: 3,
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            Agent Dashboard · Portugal
          </div>
        </div>
        <button
          onClick={() => canSearch && setShowSearch((s) => !s)}
          aria-hidden={!canSearch}
          tabIndex={canSearch ? 0 : -1}
          style={{
            background: showSearch ? `${HT_ORANGE}20` : HT_SOFT,
            border: `1px solid ${showSearch ? HT_ORANGE : HT_BORDER}`,
            borderRadius: 12,
            width: 42,
            height: 42,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            cursor: canSearch ? 'pointer' : 'default',
            visibility: canSearch ? 'visible' : 'hidden',
            pointerEvents: canSearch ? 'auto' : 'none',
            justifySelf: 'end',
          }}
        >
          🔍
        </button>
      </div>

      {canSearch && showSearch && (
        <div
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '10px 16px',
            background: HT_DARK,
            borderBottom: `1px solid ${HT_BORDER}`,
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={getSearchPlaceholder()}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              background: HT_SOFT,
              border: `1px solid ${HT_BORDER}`,
              borderRadius: 10,
              padding: '10px 14px',
              color: HT_TEXT,
              fontSize: 16,
              outline: 'none',
            }}
          />
          {search && (
            <div style={{ color: HT_MUTED, fontSize: 12, marginTop: 6 }}>
              {getSearchResultCount()} resultado
              {getSearchResultCount() !== 1 ? 's' : ''} para "{search}"
            </div>
          )}
        </div>
      )}

      <div
        ref={contentScrollRef}
        data-scroll-host="1"
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          paddingTop: 16,
          paddingBottom: 16,
          boxSizing: 'border-box',
        }}
      >
        {section === 'overview' && (
          <OverviewSection
            contracts={players}
            filtered={players}
            roster={roster}
            elite={elite}
          />
        )}
        {section === 'map' && <MapSection filtered={players} pipeline={pipeline} />}
        {section === 'pipeline' && (
          <PipelineSection
            pipeline={pipeline}
            roster={roster}
            elite={elite}
            onAddClub={addPipelineClub}
            onEditClub={editPipelineClub}
            onDeleteClub={deletePipelineClub}
            onCreateContract={(club) => setPipelineContractModal({ club })}
          />
        )}
        {section === 'contracts' && (
          <ContractsSection
            filtered={filtered}
            onAdd={() => setModal({ mode: 'add' })}
            onEdit={(p) => setModal({ mode: 'edit', player: p })}
            onDelete={handleDelete}
            onProfile={setProfileModal}
            onToggleStatus={toggleContractStatus}
          />
        )}
        {section === 'players' && (
          <PlayersEliteSection
            roster={roster}
            elite={elite}
            search={search}
            onAddRoster={addRoster}
            onEditRoster={editRoster}
            onDeleteRoster={deleteRoster}
            onAddElite={addElite}
            onEditElite={editElite}
            onDeleteElite={deleteElite}
            onProfile={setProfileModal}
          />
        )}
      </div>

      {/* Bottom nav — limite real do flex container, sem position fixed */}
      <div
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: `1px solid ${HT_BORDER}`,
          display: 'flex',
          padding: `8px 0 calc(10px + env(safe-area-inset-bottom, 0px))`,
          boxShadow: '0 -6px 24px rgba(17,24,39,0.07)',
          flexShrink: 0,
          zIndex: 50,
        }}
      >
        {NAV.map((n) => {
          const active = section === n.id;
          return (
            <button
              key={n.id}
              onClick={() => goToSection(n.id)}
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                padding: '6px 0',
                minHeight: 54,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  background: active ? HT_ORANGE : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.18s ease, transform 0.15s ease',
                  transform: active ? 'scale(1.08)' : 'scale(1)',
                  boxShadow: active ? `0 4px 14px ${HT_ORANGE}55` : 'none',
                }}
              >
                <n.Icon color={active ? '#FFFFFF' : '#B0A89E'} />
              </div>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: active ? HT_ORANGE : HT_MUTED,
                  transition: 'color 0.18s ease',
                  letterSpacing: '0.02em',
                }}
              >
                {n.label}
              </div>
            </button>
          );
        })}
      </div>

      {modal && (
        <ErrorBoundary>
          <PlayerModal
            player={modal.mode === 'edit' ? modal.player : null}
            roster={sortByName([...roster, ...elite])}
            onSave={handleSave}
            onClose={() => setModal(null)}
          />
        </ErrorBoundary>
      )}
      {rosterModal && (
        <ErrorBoundary>
          <RosterModal
            athlete={rosterModal.mode === 'edit' ? rosterModal.athlete : null}
            onSave={saveRoster}
            onClose={() => setRosterModal(null)}
          />
        </ErrorBoundary>
      )}
      {eliteModal && (
        <ErrorBoundary>
          <RosterModal
            athlete={eliteModal.mode === 'edit' ? eliteModal.athlete : null}
            onSave={saveElite}
            onClose={() => setEliteModal(null)}
            title="Elite Ticket"
          />
        </ErrorBoundary>
      )}
      {pipelineModal && (
        <ErrorBoundary>
          <PipelineClubModal
            club={pipelineModal.mode === 'edit' ? pipelineModal.club : null}
            roster={roster}
            elite={elite}
            onSave={savePipelineClub}
            onClose={() => setPipelineModal(null)}
          />
        </ErrorBoundary>
      )}
      {pipelineContractModal && (
        <ErrorBoundary>
          <PipelineContractModal
            club={pipelineContractModal.club}
            onConfirm={createPipelineContract}
            onClose={() => setPipelineContractModal(null)}
          />
        </ErrorBoundary>
      )}
      {profileModal && (
        <ErrorBoundary>
          <PlayerProfileModal
            player={profileModal}
            contracts={players}
            onClose={() => setProfileModal(null)}
            onEdit={(p) => {
              setModal({ mode: 'edit', player: p });
              setProfileModal(null);
            }}
          />
        </ErrorBoundary>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800;900&display=swap');
        html,body,#root{margin:0;min-height:100%;background:${HT_DARK};}
        *{-webkit-tap-highlight-color:transparent;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-thumb{background:#D1D5DB;border-radius:2px;}
        input::placeholder{color:#9CA3AF;}
        button:active{opacity:0.8;}
      `}</style>
    </div>
  );
}

export default function App() {
  const [authenticatedUser, setAuthenticatedUser] = useState(null);

  return authenticatedUser ? (
    <DashboardApp authenticatedUser={authenticatedUser} />
  ) : (
    <AuthHomePage onLogin={setAuthenticatedUser} />
  );
}
