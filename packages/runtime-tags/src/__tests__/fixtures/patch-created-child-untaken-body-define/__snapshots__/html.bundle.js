// tags/child.marko
const $Row_content__walks = " D%c%c%l";
const $Row_content__template = "<button class=x><!> <!> <!></button>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><!>`)($Row_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%c`)($Row_content__walks);
const $setup = [["a>b3"], ["a>b1"]];
_shells({
	b: `b a>b3!a>b1;${((_w0) => `/${_w0}&%c`)($Row_content__walks)};${((_w0) => `${_w0}<!><!>`)($Row_content__template)}`,
	b4: "b4,<body><p>document</p></body>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_doc = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = input.start;
	const Row = { content: _content("b0", ({ v }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button class=x>${_text_mark($scope1_id, "b", v, _write_guard($scope1_reason, 0), $scope1_reason, 0)} ${_text_mark($scope1_id, "c", n, 2)} ${_text_mark($scope1_id, "d", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b1");
		$cg__input_label && _patch_render($scope1_id, "b2");
		_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b2"), "b3");
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Row.content({ v: input.label });
	_patch_child_end();
	_if(() => {
		if (input.doc) {
			const $scope2_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 2) && _scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, $wg__input_doc, 1, 0, 0, ["b4"], $scope0_reason, 2);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b5", n);
	_scope($scope0_id, {
		h: n,
		i: _write_if($scope0_reason, 1) && $input_label__closures,
		j: $n__closures,
		a: _existing_scope($childScope)
	});
	$wg__input_doc || _resume_branch($scope0_id);
}, 1);

// template.marko
_shells({
	a: "a;D l%;<h1> </h1><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | _updates_from($scope0_reason, 1) << 3);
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
