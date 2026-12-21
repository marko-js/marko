// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let item = undefined;
	_html(`<output>${_text_mark($scope0_id, "#text/0", item?.onRead() ?? "none")}</output><button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { item }, "__tests__/template.marko", 0, { item: "1:6" });
}, 1);
