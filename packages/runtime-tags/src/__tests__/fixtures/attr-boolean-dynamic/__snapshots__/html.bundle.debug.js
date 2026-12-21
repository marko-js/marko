// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let disabled = true;
	_html(`<input${_attr("disabled", disabled)}>${_el_mark($scope0_id, "#input/0")}<button>${_text_mark($scope0_id, "#text/2", disabled ? "enable" : "disable")}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { disabled }, "__tests__/template.marko", 0, { disabled: "1:6" });
}, 1);
