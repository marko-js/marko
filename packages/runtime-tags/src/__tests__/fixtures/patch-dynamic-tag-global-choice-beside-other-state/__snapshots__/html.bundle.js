// template.marko
_shells({
	a1: "a1",
	a0: "a0;D%;<div class=wrap><!></div>",
	a: "a !a3; D l%;<button class=toggle> </button><!><!>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let n = 0;
	_html(`<button class=toggle>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	const Wrap = { content: _content_resume("a0", ({ content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html("<div class=wrap>");
		_dynamic_tag($scope1_id, "a", content, {}, 2, 0, 0, _write_guard($scope1_reason, 0));
		_html("</div>");
		_write_if($scope1_reason, 0) && _scope($scope1_id, {});
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "c", $global$1.p ? "p" : Wrap, {}, 10, _content_resume("a1", () => {
		_scope_id();
		_scope_reason();
		_html("<em>hello</em>");
	}, $scope0_id), 0, $scope0_page);
	_fill_global_subscribe("a2", $scope0_id);
	_script($scope0_id, "a3");
	_unfilled_if() && _patch_write($scope0_id, "we", Wrap, 1);
	_patch_let($scope0_id, "a4", n);
	_scope($scope0_id, {
		d: n,
		e: _unfilled_if() && Wrap
	});
}, 1);
