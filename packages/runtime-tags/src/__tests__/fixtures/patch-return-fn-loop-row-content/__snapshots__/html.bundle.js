// tags/make.marko
const $setup$2 = [[]];
_shells({ c: "c," });
var make_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "c0", $scope0_id);
	_scope($scope0_id, { c: input.title });
	return $return;
});

// tags/list.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b2: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}&b%c`)("")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)("")}`]
});
var list_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $ui__input_items = _unfilled_if($scope0_reason, 1), $fg__input_items = _filled_guard($scope0_reason, 1);
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0, $ui__input_items && 1);
		let fn = make_default({ title: item.title });
		$fg__input_items && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "xg", fn, !_server_guard($scope0_reason, 1));
		$ui__input_items && _var($scope1_id, "b", $childScope, "b0");
		_patch_child_end();
		_dynamic_tag($scope1_id, "c", _client_renders($scope0_reason, 0) ? 0 : input.content, { fn }, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 2);
		_patch_render($scope1_id, "b1", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + ($fg__input_items ? " g" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && fn,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "b2", $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "b3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && input.content }) || $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a1: "a1",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	list_default({
		items: input.items,
		content: _content_resume("a1", ({ fn }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_patch_write($scope1_id, "xe", fn);
			_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a0", 1, 1);
			_scope($scope1_id, { e: fn });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
