// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_body = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_body = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, { body: input.body }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_content ? " d" : "") + ($fg__input_body ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_body && input.content,
		e: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_body && input.body
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1)), $fg__input_body && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.body, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a4: "a4",
	a3: "a3",
	a0: "a0 !a1",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 0), $ui__input_title = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_html("<output id=out></output>");
	const Shown = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button class=call>${_text_mark($scope1_id, "b", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a2", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a2");
	}, $scope0_id) };
	const Hidden = { content: _content_resume("a3", () => {
		_scope_id();
		_scope_reason();
		_html("<p>hidden</p>");
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({
		body: input.title === "b" ? Hidden : Shown,
		content: _content_resume("a4", ({ body }) => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_dynamic_tag($scope3_id, "a", body, {}, 2, 0, 0, _write_guard($scope3_reason, 0));
			_write_if($scope3_reason, 0) && _scope($scope3_id, {});
		}, $scope0_id)
	});
	_patch_child_end();
	$ui__input_title && _patch_write($scope0_id, "we", Shown, 1);
	$ui__input_title && _patch_write($scope0_id, "wf", Hidden, 1);
	$cg__input_title && _patch_render($scope0_id, "a6");
	_scope($scope0_id, {
		d: input.title,
		e: $ui__input_title && Shown,
		f: $ui__input_title && Hidden,
		h: _write_if($scope0_reason, 0) && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a5", "d");
}, 1);
