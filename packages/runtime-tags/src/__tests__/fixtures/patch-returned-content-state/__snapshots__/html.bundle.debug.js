// tags/one.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = [[]];
_shells({ "__tests__/tags/one.marko": "^__tests__/tags/one.marko," });
var one_default = _template("__tests__/tags/one.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.content;
	return $return;
});

// tags/two.marko
const $template$2 = "<i></i>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/two.marko": "^__tests__/tags/two.marko,<i></i>" });
var two_default = _template("__tests__/tags/two.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i></i>");
	const $return = input.content;
	return $return;
});

// tags/wrap.marko
const $template$1 = "<!><!><div></div>";
const $walks$1 = "b1b b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b1b ;<!><!><div></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.first ? one_default : two_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/tags/wrap.marko/var/item#0");
	_var($scope0_id, "#scopeOffset/1", $inputfirstAB_scope, "__tests__/tags/wrap.marko/var/item#0");
	_html("<div>");
	_attr_content("#div/2", $scope0_id, item, 1, 1, _return_source(item) << 1, 0);
	_html(`</div>${_el_mark($scope0_id, "#div/2")}`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_first+input_content#1", (($fg__input_first ? " input_first" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_first: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		input_content: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content
	}, "__tests__/tags/wrap.marko", 0, {
		input_first: ["input.first"],
		input_content: ["input.content"]
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_first", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Item = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let count = 1;
		_html(`<button>${_text_mark($scope1_id, "#text/1", count)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_patch_let($scope1_id, "__tests__/template.marko/fill/count#2", count);
		_scope($scope1_id, { count }, "__tests__/template.marko", "1:2", { count: "2:8" });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
			wrap_default({ content: Item });
			_patch_child_end();
			!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Item", Item);
			_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:Item", Item, 1);
	_scope($scope0_id, { Item: $ui__input_show && Item }, "__tests__/template.marko", 0, { Item: "1:9" });
}, 1);
