// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2));
	_dynamic_tag($scope0_id, "a", input.content, { fmts: [_bind_resume((value) => input.title + ":" + value, "b0", $scope0_id)] }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b1", (($fg__input_content ? " d" : "") + ($fg__input_title ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.content,
		e: input.title
	}) || $fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a4: "a4",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`],
	a3: "a3 !a0; D ;<button class=call> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		title: input.title,
		content: _content_resume("a4", ({ fmts }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_for_of(fmts, (fmt) => {
				const $scope2_id = _scope_id();
				_patch_write($scope2_id, "xd", fmt);
				let count = 0;
				_html(`<button class=call>${_text_mark($scope2_id, "b", fmt(count))}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_patch_render($scope2_id, "a1", "d");
				_patch_let($scope2_id, "a2", count);
				_scope($scope2_id, {
					d: fmt,
					e: count
				});
			}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "a3");
			_scope($scope1_id, {});
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
