// template.marko
const go = $go;
function $go() {
	document.getElementById("out").textContent = "v:a";
}
_resume("__tests__/template.marko/fn/$go#0", $go);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const get = () => go;
	_html("<output id=out></output>");
	forOf([get()], (f) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { f }, "__tests__/template.marko", "4:2", { f: "4:6" });
	});
}, 1);
