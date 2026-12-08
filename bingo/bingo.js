const ofcom = "RGFtbiA0OCAsQ2hhdiA1NiAsQmxvb2R5IDU5ICxDb3cgNjEgLEdpdCA2MSAsQ3JhcCA2MiAsU29kIG9mZiA2MyAsR2luZy1lciA3MSAsUGlzc2VkIG9mZiA3MiAsQnVnZ2VyIDcyICxFZmZpbmcgNzMgLFBpc3NlZCA3MyAsRmVjayA3NSAsRG91Y2hlYmFnIDc1ICxNaW5nZXIgNzYgLFRvc3NlciA3OCAsU2hpdCA3OSAsQmludCA4MCAsU2hpdGUgODEgLEJpdGNoIDgyICxTb24gb2YgYSBiaXRjaCA4MiAsRGlja2hlYWQgODQgLFR3YXQgODQgLEJlbGxlbmQgODQgLEJ1bWJlcmNsYXQgODUgLEJhc3RhcmQgODUgLEJsb29kY2xhYXQgODYgLEN1Y2sgODYgLFdhbmtlciA5MCAsRnVjayA5MCAsTW90aGVyZnVja2VyIDkyICxCYWxscyA2OSAsQXJzZSA3MSAsQm9sbG9ja3MgNzkgLEtub2IgODAgLFRpdHMgODAgLENob2FkIDgzICxGYW5ueSA4MyAsQXJzZWhvbGUgODMgLERpY2sgODMgLEJhd2JhZyA4MyAsQmVhdmVyIDg0ICxQcmljayA4NSAsU25hdGNoIDg1ICxHYXNoIDg1ICxQdW5hbmkgODYgLENvY2sgODYgLFB1c3N5IDg3ICxKYXBzIGV5ZSA4OCAsQ2x1bmdlIDg5ICxNaW5nZSA4OSAsUHVzc3kgaG9sZSA5MSAsQ3VudCA5NCAsQm9uayA3MyAsVGFydCA3NSAsRnJpZ2dpbmcgNzYgLEJhbmcgNzYgLFNrYW5rIDgxICxTaGFnIDgyICxNSUxGIDgzICxOb25jZSA4NCAsU2xhcHBlciA4NSAsSG8gODYgLFNwdW5rIDg3ICxKaXp6IDg4ICxTbGFnIDg4ICxXaG9yZSA4OSAsU2x1dCA5MCAsUHJpY2t0ZWFzZXIgOTEgLEN1bSA5MiAsQ29ja3N1Y2tlciA5MyAsVXBwaXR5IDQ4ICxKb2NrIDYyICxPcmllbnRhbCA2NCAsSmV3IDY1ICxUYWZmIDY5ICxQYWRkeSA3MCAsVGlua2VyIDcwICxDcmFja2VyIDcwICxDb2xvdXJlZCA3MiAsTmF6aSA3MyAsTWljayA3NCAsQ2hpbmFtYW4gNzggLEZyZXNoeSA3OSAsQ29jb251dCA4MSAsS3JhdXQgODEgLE5pcCA4MSAsR29sbHkgODEgLFNsb3BlIDgyICxCdWQgQnVkIDgyICxVbmNsZSBUb20gODMgLFBpa2V5IDg0ICxOZWdybyA4NCAsSmFwIDg0ICxIYWxmLWNhc3RlIDg1ICxHaXBwbyA4NSAsSG9ua3kgODUgLE1vbmtleSA4NyAsU3BhZGUgODggLFBhamVldCA4OCAsU3BpYyA4OSAsUmFnaGVhZCA4OSAsWWlkIDg5ICxTaGVlcCBzaGFnZ2VyIDg5ICxHb2xsaXdvZyA5MCAsS2lrZSA5MCAsQ3VycnkgTXVuY2hlciA5MSAsQ2hpbmt5IDkxICxQYWtpIDkyICxEYXJreSA5MiAsQ2hpbmcgQ2hvbmcgOTIgLFNhbWJvIDkyICxKdW5nbGUgYnVubnkgOTMgLFdvZyA5NCAsQ29vbiA5NCAsTmlnZ2VyIDk0ICxOaWctbm9nIDk1ICxHb2QgNDEgLEdvZGRhbSA1NyAsSmVzdXMgQ2hyaXN0IDU3ICxIdW4gNTkgLEpldyA2NSAsQmlibGUgYmFzaGVyIDcwICxQYXBpc3QgNzYgLFByb2QgNzggLEZlbmlhbiA3OSAsVGFycmllciA4NSAsVGFpZyA4OCAsTXV6emllIDg4ICxZaWQgODkgLEtpa2UgOTAgLFRyYW5zc2V4dWFsIDYwICxRdWVlbiA2NSAsQ2lzIDcwICxCdW1tZXIgNzAgLFRFUkYgNzMgLFF1ZWVyIDc2ICxGYWlyeSA3NyAsUGFuc3kgNzggLEhlLXNoZSA3OSAsVGhhdCdzIGdheSA3OSAsTWluY2luZyA4MSAsTmFuY3kgODEgLFNoZW1hbGUgODEgLFBvbmNlIDgyICxCZW50IDg0ICxUcmFubnkgODUgLFBvb2YgODUgLEJlbmRlciA4NiAsQmF0dHkgYm95IDg2ICxHZW5kZXIgYmVuZGVyIDg3ICxIb21vIDg4ICxTaGlydCBsaWZ0ZXIgODkgLEZ1ZGdlIHBhY2tlciA4OSAsTGV6emEgODkgLER5a2UgOTAgLEZhZ2dvdCA5MCAsRmFnIDkwICxSdWdtdW5jaGVyIDkxICxDaGljayB3aXRoIGEgZGljayA5MSAsQnV0dCBiYW5kaXQgOTEgLE11ZmYgZGl2ZXIgOTEgLFdoZWVsY2hhaXIgYm91bmQgNTUgLE51dHRlciA1OSAsSGFuZGljYXBwZWQgNjQgLExvb25leSA2NCAsSW52YWxpZCA2NSAsUHN5Y2hvIDY1ICxNb3JvbiA2NiAsTWVudGFsIDY2ICxEZWFmIGFuZCBkdW1iIDY3ICxJbWJlY2lsZSA2NyAsQ3JldGluIDY4ICxEaXYgNjggLFNwZWNpYWwgNjkgLE1lbnRhbGx5IGNoYWxsZW5nZWQgNjkgLER3YXJmIDczICxNaWRnZXQgNzggLFNjaGl6byA4MSAsRG93bnMgODIgLENyaXBwbGUgODIgLFdpbmRvdyBsaWNrZXIgODYgLE1vbmcgODkgLEZsaWQgODkgLFJldGFyZCA5MCAsU3Bhc3RpYyA5Mw=="
const DefaultListText = "QnVja2V0IGhhdCwgU2FuZCBjYXN0bGUsIE11bGxldCwgRHJvcHBlZCBzb21ldGhpbmcsIGZpZ2h0L2FyZ3VtZW50ICwgQ2FyIGRlbGl2ZXJ5IC8gcGlja3VwLCBUcmljeWNsZSwgU29tZW9uZSBiZWluZyBzaWNrLCBEcm9wcGVkIGZvb2Qgb3Igc3BpbGxlZCBkcmluaywgQmVhY2ggZ290aCwgcG9saWNlIGNhciAvIGFtYnVsYW5jZSAvIGZpcmUgdHJ1Y2ssIFRyaXAsIEFsbW9zdCBnZXQgaGl0IGJ5IGNhciwgQmFjaGVsb3JldHRlIHBhcnR5LCBCYW5kYWdlIGR1ZGUsIFdoZWVsY2hhaXIsIFNlbGZpZSwgRHVtYiBoYXQsIE9mZmVuc2l2ZSB0IHNoaXJ0LCBOb3NlIHBpY2sgLyB3ZWRnaWUgcHVsbCAvIGNyb3RjaCBncmFiIC8gc3BpdCwgQ3J5aW5nLCBEYW5jaW5nLCBMdXh1cnkgY2FyLCBTaXR0aW5nIG9uIHRoZSBncm91bmQsIERlYWQgUGFycm90IEhlYWQsIGZsYWcgY2xvdGhlcywgQ293Ym95IGhhdCwgQ2FuIHNlZSBGYWNlVGltZSBzY3JlZW4sIEFnZ3Jlc3NpdmUgaG9ua2luZywgSGlnaCBmaXZlLCBIYW5kc2hha2UsIEh1ZywgTGl0dGVyYnVnLCBEcnVuayB3YWxrLCBKZWFucyBhbmQgZmxpcCBmbG9wcywgR3V5LW9uLWd1eSBzY29vdGVyLCBNZWVtYXcsIEhvb2ZpbiBpdCwgQmFyZWZvb3QsIERvdWJsZSBmaXN0aW5nLEZvcm1hbCBhdHRpcmUsIFNrYXRlYm9hcmQsIFNvbWVvbmUgeWVsbHMgdG8gd2FpdCB1cCwgVHdlcmtpbmcsIEotd2FsayBjb3dhcmQsIFNlcGFyYXRlZCBhdCB0aGUgY3Jvc3N3YWxrLCBZYXduaW5nLCBNYXRjaGluZyBvdXRmaXRzLCBDaHVnLCBEaWNraGVhZCB0cnVjaywgSGVhZCBzaGVlbiwgT3ZlcnN0YXllZCB5b3VyIHdlbGNvbWUsIE5ldyBib290IGdvb2ZpbmcsIENhbW8sIFNwb3J0cyBKZXJzZXksIFN3ZWV0IFN0YWNoZSwgV2Fsa3MgUGFzdCAzKyBUaW1lcywgTG9va3MgbGlrZSBhIFBsYXllciwgQ2FycnlpbmcgYW4gSW5zdHJ1bWVudCwgT2J2aW91c2x5IER5ZWQgSGFpciwgQ2VsZWJyaXR5IExvb2stQWxpa2UsIFBhd1BhdywgU3RyZWV0IENvcCwgRmlzdCBCdW1wLCBGYW5ueSBQYWNrLCBPbiB0aGUgRmVuY2UgYWJvdXQgRW50ZXJpbmcsIFNjb290ZXIgR2FuZyAzKywgRG9nLCBDb3dib3kgQm9vdHM="

function PopRandElm(arr){

  if (arr.length === 0 ) return undefined;
  const index = Math.floor(Math.random()*arr.length);
  return arr.splice(index,1)[0];

}

function BuildBingo(){

  var form = document.getElementById("frm1");
  var input = form.elements.input.value.trim();
  var list = form.elements.list.value.trim();
  var bingo_central = form.elements.bingo_central.value.trim().replace(/\n/g,"<p>");
  if (bingo_central===''){
    bingo_central='Beach<p>&#x1F3D6<p>Bingo';
  }
  if (list=="ofcom"){
    bingo_central='Political<p>Correctness<p>Bingo'
  }
  var output = document.getElementById("output");
  var inputs = input.split(/,/).filter(Boolean);
  var DefaultList = atob(DefaultListText).split(/,/).filter(Boolean)
  while (inputs.length < 24){
    inputs = inputs.concat(PopRandElm(DefaultList));
  }
  var BingoTable = '<table style="width:100%; height:100%;">';
  for (var i = 0; i < 5; i++) {
    BingoTable += '<tr>';
    for (var x = 0; x < 5; x++) {
      if (i === 2 && x === 2) {
        BingoTable += '<td>'+bingo_central+'</td>';
        continue;
      }
      BingoTable += '<td>' + PopRandElm(inputs) + '</td>';
    }
    BingoTable += '</tr>';
  }
  output.innerHTML = BingoTable

}

function CopyList(){
  var form = document.getElementById("frm1");
  var list = form.elements.list.value.trim();
  if (list =="ofcom"){//ofcom public attitudes to offensive language list with %rank for old films and TV
  navigator.clipboard.writeText(atob(ofcom));
  }else if (list =="Default" || list==""){//list inspited by regulation podcast's sloppy joes bingo
  navigator.clipboard.writeText(atob(DefaultListText));
  }
}