// tags/my-box.marko
var my_box_default = _template("__tests__/tags/my-box.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div");
	_attrs_content(input, "#div/0", $scope0_id, "div");
	_html(`</div>${_el_mark($scope0_id, "#div/0")}`);
	_script($scope0_id, "__tests__/tags/my-box.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/my-box.marko", 0, { "EventAttributes:#div/0": ["...input", "1:9"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	my_box_default({
		class: "x",
		content: _content("__tests__/template.marko/content#0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<button type=button class=inc>increment</button>${_el_mark($scope1_id, "#button/0")}<span class=count>${_text_mark($scope1_id, "#text/1", count)}</span>`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_scope($scope1_id, { count }, "__tests__/template.marko", "1:1", { count: "2:8" });
		}, $scope0_id)
	});
}, 1);
