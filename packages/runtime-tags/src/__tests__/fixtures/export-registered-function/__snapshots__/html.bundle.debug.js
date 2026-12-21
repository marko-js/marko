// template.marko
function shout(message) {
	return message.toUpperCase() + "!";
}
const whisper = (message) => message.toLowerCase();
_resume("__tests__/template.marko/export/shout#0", shout);
_resume("__tests__/template.marko/export/whisper#1", whisper);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let loud = shout;
	let quiet = whisper;
	let message = "Hello";
	_html(`<button>up</button>${_el_mark($scope0_id, "#button/0")}<button>down</button>${_el_mark($scope0_id, "#button/1")}<div>${_text_mark($scope0_id, "#text/2", message)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {
		loud,
		quiet,
		message
	}, "__tests__/template.marko", 0, {
		loud: "4:6",
		quiet: "5:6",
		message: "6:6"
	});
}, 1);
