// tags/one.marko
_shells({ b: "b," });
var one_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return input.content;
});

// tags/two.marko
_shells({ c: "c,<i></i>" });
var two_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i></i>");
	return input.content;
});

// tags/wrap.marko
const $template = "<!><!><div></div>";
const $walks = "b1b b";
const $setup = [[]];
_shells({ d: "d;b1b ;<!><!><div></div>" });
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.first ? one_default : two_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "d0");
	_var($scope0_id, "b", $inputfirstAB_scope, "d0");
	_html("<div>");
	_attr_content("c", $scope0_id, item, 1, 1, _return_source(item) << 1, 0);
	_html(`</div>${_el_mark($scope0_id, "c")}`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "d1", (($fg__input_first ? " f" : "") + ($fg__input_content ? " g" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		g: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.content, !_server_guard($scope0_reason, 2)));
});

// template.marko
_shells({
	a0: "a0 !a1",
	a: "a;b%;<!><!><!>",
	a3: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Item = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let count = 1;
		_html(`<button>${_text_mark($scope1_id, "b", count)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_patch_let($scope1_id, "a2", count);
		_scope($scope1_id, { c: count });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope2_id, "a", 0);
			wrap_default({ content: Item });
			_patch_child_end();
			!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "we", Item);
			_scope($scope2_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "we", Item, 1);
	_scope($scope0_id, { e: $ui__input_show && Item });
}, 1);
