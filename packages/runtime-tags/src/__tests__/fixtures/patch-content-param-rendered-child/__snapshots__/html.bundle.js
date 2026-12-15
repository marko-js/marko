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

// tags/pick.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({
	b3: "b3;b%;<!><!><!>",
	b0: "b0 !b1; D ;<button class=call> </button>",
	b: [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var pick_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const Shown = { content: _content("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button class=call>${_text_mark($scope1_id, "b", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b1");
		$cg__input_title && _patch_render($scope1_id, "b2");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "b2");
	}, $scope0_id, 0) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({
		body: Shown,
		content: _content("b3", ({ body }) => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "a", body, {}, 2, 0, 0, _write_guard($scope2_reason, 0));
			_write_if($scope2_reason, 0) && _scope($scope2_id, {});
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: input.title,
		f: _write_if($scope0_reason, 0) && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	pick_default({ title: input.title });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
