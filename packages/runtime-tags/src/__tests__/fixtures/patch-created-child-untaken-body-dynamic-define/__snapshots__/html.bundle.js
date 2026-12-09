// tags/child.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	b0: "b0 !b1; D%c%;<button class=x><!> <!></button>",
	b: "b;b%b%;<!><!><!><!>",
	b5: "b5,<body><p>document</p></body>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_start__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Thing = { content: _content("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let x = input.start;
		_html(`<button class=x>${_text_mark($scope1_id, "b", x)} ${_text_mark($scope1_id, "c", input.label, _write_guard($scope0_reason, 3) * 2, $scope0_reason, 3)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b1");
		$cg__input_start && _patch_render($scope1_id, "b2");
		$cg__input_label && _patch_render($scope1_id, "b3");
		_filled_guard($scope0_reason, 2) && _patch_let($scope1_id, "b4", x);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_start__closures, _scope($scope1_id, {
			d: x,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}), $cg__input_start && "b2"), $cg__input_label && "b3");
	}, $scope0_id, 0) };
	_dynamic_tag($scope0_id, "a", Thing, {}, 2, 0, 0, 0, 0, 0);
	_if(() => {
		if (input.doc) {
			const $scope2_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 4) && _scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["b5"], $scope0_reason, 4);
	_scope($scope0_id, {
		i: _write_if($scope0_reason, 2) && $input_start__closures,
		j: _write_if($scope0_reason, 3) && $input_label__closures
	});
}, 1);

// template.marko
_shells({
	a: "a;D l%;<h1> </h1><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label__OR__input_start = _updates_from($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label__OR__input_start << 1 | $uf__input_label__OR__input_start << 3 | _updates_from($scope0_reason, 3) << 5 | _updates_from($scope0_reason, 1) << 7);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({
				label: input.label,
				start: input.start
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a2"], $scope0_reason, 2);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a0", "e");
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a1", "g");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.start
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)), $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xg", input.start, !_server_guard($scope0_reason, 3)));
}, 1);
