// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_body = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_body = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, { body: input.body }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_content ? " d" : "") + ($fg__input_body ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_body && input.content,
		e: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_body && input.body
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1)), $fg__input_body && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.body, !_server_guard($scope0_reason, 2)));
});

// tags/mid.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({
	b0: "b0;b%;<!><!><!>",
	b: [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var mid_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_content = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_content << 1 | $uf__input_content << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({
		body: input.content,
		content: _content_resume("b0", ({ body }) => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", body, {}, 2, 0, 0, _write_guard($scope1_reason, 0));
			_write_if($scope1_reason, 0) && _scope($scope1_id, {});
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a2: "a2 !a0; D ;<button class=call> </button>",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_html("<output id=out></output>");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	mid_default({ content: _content("a2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button class=call>${_text_mark($scope1_id, "b", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		$cg__input_title && _patch_render($scope1_id, "a1");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a1");
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.title,
		e: _write_if($scope0_reason, 0) && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0));
}, 1);
