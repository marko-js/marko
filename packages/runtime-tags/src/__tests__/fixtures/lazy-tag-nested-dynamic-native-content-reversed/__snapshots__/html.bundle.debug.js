// grand-child.marko
var grand_child_default = _template("__tests__/grand-child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_as__OR__input_content = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.as || "section", { content: input.content }, 0, 0, $wg__input_as__OR__input_content);
	_script($scope0_id, "__tests__/grand-child.marko/effect#0", $wg__input_as__OR__input_content);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_as: _write_if($scope0_reason, 2) && input.as,
		input_content: _write_if($scope0_reason, 1) && input.content
	}, "__tests__/grand-child.marko", 0, {
		input_as: ["input.as"],
		input_content: ["input.content"]
	});
});

// child.marko
const $GrandChild_withLoadAssets = withLoadAssets(() => grand_child_default, "__tests__/grand-child.marko", flush, "ready:__tests__/grand-child.marko");
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	$GrandChild_withLoadAssets({ content: _content("__tests__/child.marko/content#0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		let count = 0;
		_html(`<button>count:${_text_mark($scope1_id, "#text/1", count, 2)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/child.marko/effect#1");
		_scope($scope1_id, { count }, "__tests__/child.marko", "3:2", { count: "4:8" });
	}, $scope0_id) });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	$Child_withLoadAssets({});
}, 1);
