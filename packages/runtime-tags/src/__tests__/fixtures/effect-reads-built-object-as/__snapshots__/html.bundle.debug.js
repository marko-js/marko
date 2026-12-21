// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const item = { t: input.title };
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/item#0");
	_scope($scope0_id, { item }, "__tests__/template.marko", 0, { item: "1:8" });
}, 1);
