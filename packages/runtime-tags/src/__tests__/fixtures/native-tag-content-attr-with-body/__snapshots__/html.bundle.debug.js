// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let message = "hi";
	_html(`<button>bump</button>${_el_mark($scope0_id, "#button/0")}<div>static body</div><div>repeated</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { message }, "__tests__/template.marko", 0, { message: "1:6" });
}, 1);
