// tags/fwd.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b2: "b2;D%;<div class=wrap><!></div>",
	b0: "b0;b%;<!><!><!>",
	b: "b;b%;<!><!><!>"
});
var fwd_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_content__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	const Wrap = { content: _content_resume("b2", ({ content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html("<div class=wrap>");
		_dynamic_tag($scope2_id, "a", content, {}, 2, 0, 0, _write_guard($scope2_reason, 0));
		_html("</div>");
		_write_if($scope2_reason, 0) && _scope($scope2_id, {});
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", $global$1.p ? "p" : Wrap, {}, 18, _content_resume("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", input.content, {}, 10, 0, 0, $wg__input_content, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1", $cg__input_content);
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_content && "b1", $wg__input_content);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.content) && _patch_subscribers($scope0_id, "b4", "d"), { d: input.content })]), 0, $scope0_page);
	_fill_global_subscribe("b3", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "we", Wrap, 1);
	_scope($scope0_id, {
		d: $scope0_page && (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.content,
		e: _unfilled_if() && Wrap,
		g: $wi__input_content && $input_content__closures
	}) || _filled_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b4", "d");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1]
];
_shells({
	a1: "a1,<em>x</em>",
	a: [$setup, `;${((_w0) => ` D l/${_w0}&b`)("b%c")};${((_w0) => `<button class=toggle> </button>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=toggle>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	fwd_default({ content: _content_resume("a1", () => {
		_scope_reason();
		_scope_id();
		_html("<em>x</em>");
	}, $scope0_id) });
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a2", n);
	_scope($scope0_id, {
		d: n,
		c: _existing_scope($childScope)
	});
}, 1);
