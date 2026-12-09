// tags/my-tag.marko
const $template = "<!><!><!>";
const $setup = [[]];
_shells({ b: "b !;b%;<!><!><!>" });
var my_tag_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 3), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__input_class = _filled_guard($scope0_reason, 2), $fg__htmlInput = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const { as: inputAs, class: inputClass, content: inputContent, ...htmlInput } = input;
	let content = { content: _content_resume("b0", () => {
		_scope_id();
		_scope_reason();
		_html("default");
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : inputAs || "div", {
		...htmlInput,
		class: ["foo", inputClass],
		content
	});
	_script($scope0_id, "b1", 1, $fg__input_content);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "b2", (($fg__input_as ? " d" : "") + ($fg__input_class ? " e" : "") + ($fg__htmlInput ? " g" : "")).slice(1));
	_patch_let($scope0_id, "b3", content);
	_scope($scope0_id, {
		d: inputAs,
		e: inputClass,
		f: inputContent,
		g: htmlInput,
		i: _write_if($scope0_reason, 0) && content
	}) || ($fg__input_as && _patch_write($scope0_id, "xd", inputAs, !_server_guard($scope0_reason, 1)), $fg__input_class && _patch_write($scope0_id, "xe", inputClass, !_server_guard($scope0_reason, 2)), $fg__input_content && _patch_write($scope0_id, "xf", inputContent, !_server_guard($scope0_reason, 3)), $fg__htmlInput && _patch_write($scope0_id, "xg", htmlInput, !_server_guard($scope0_reason, 4)));
});

// template.marko
_shells({
	a0: "a0",
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_id__OR__input_title = _updates_from($scope0_reason, 2), $ui__input_id__OR__input_title = _unfilled_if($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 5), $ui__input_on__OR__input_title = _unfilled_if($scope0_reason, 1), $ui__input_on__OR__input_id = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 6), $fg__input_id = _filled_guard($scope0_reason, 7), $cg__input_on = _client_guard($scope0_reason, 5), $fg__input_title = _filled_guard($scope0_reason, 8);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1 | _updates_from($scope0_reason, 6) << 3 | $uf__input_id__OR__input_title << 5 | $uf__input_id__OR__input_title << 9);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			my_tag_default({
				as: input.as,
				id: input.id,
				title: input.title,
				content: _content_resume("a0", () => {
					_scope_reason();
					_scope_id();
					_html("Div");
				}, $scope1_id)
			});
			_patch_child_end();
			_client_guard($scope0_reason, 6) && _patch_render($scope1_id, "a1");
			_patch_render($scope1_id, "a2", ((_filled_guard($scope0_reason, 7) ? " ^f" : "") + (_filled_guard($scope0_reason, 8) ? " ^g" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["a3"], $scope0_reason, 5);
	$fg__input_as && $cg__input_on && _patch_render($scope0_id, "a1", "e");
	$fg__input_id && $cg__input_on && _patch_render($scope0_id, "a4", "f");
	$fg__input_title && $cg__input_on && _patch_render($scope0_id, "a5", "g");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 5) && ($ui__input_on || _unfilled_if($scope0_reason, 6)) && input.as,
		f: _write_if($scope0_reason, 1) && ($ui__input_on__OR__input_title || $ui__input_id__OR__input_title) && input.id,
		g: _write_if($scope0_reason, 0) && ($ui__input_on__OR__input_id || $ui__input_id__OR__input_title) && input.title
	}) || ($fg__input_as && $ui__input_on && _patch_write($scope0_id, "xe", input.as, !_server_guard($scope0_reason, 6)), $fg__input_id && $ui__input_on__OR__input_title && _patch_write($scope0_id, "xf", input.id, !_server_guard($scope0_reason, 7)), $fg__input_title && $ui__input_on__OR__input_id && _patch_write($scope0_id, "xg", input.title, !_server_guard($scope0_reason, 8)));
}, 1);
