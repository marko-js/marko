// template.marko
const go = $go;
function $go() {
	document.getElementById("out").textContent = "v:a";
}
_resume("a0", $go);
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	const get = () => go;
	_html("<output id=out></output>");
	forOf([get()], (f) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_scope($scope1_id, { c: f });
	});
}, 1);
