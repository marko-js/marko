// tags/doc-shell.marko
const $template$1 = "<body><p>document</p></body>";
const $setup$1 = [[]];
_shells({ c: "c,<body><p>document</p></body>" });
var doc_shell_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<body><p>document</p>"), _trailers("</body>");
}, 1);

// tags/child.marko
const $template = "<button class=x><!> <!></button><p class=total> </p><!><!>";
const $walks = " D%c%lD l%c";
const $setup = [[], ["b1"]];
_shells({
	b: "b !b1; D%c%lD l%;<button class=x><!> <!></button><p class=total> </p><!><!>",
	b0: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("b")};${$template$1}`]
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label_length = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let count = input.start;
	const total = count + input.label.length;
	_html(`<button class=x>${_text_mark($scope0_id, "b", count)} ${_text_mark($scope0_id, "c", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}<p class=total>${_text_mark($scope0_id, "d", total)}</p>`);
	_if(() => {
		if (input.doc) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			doc_shell_default({});
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "e", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["b0"], $scope0_reason, 3);
	_script($scope0_id, "b1");
	!_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "b2", $fg__input_label_length && "j");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b3", count);
	_scope($scope0_id, {
		j: input.label?.length,
		l: count
	}) || $fg__input_label_length && _patch_write($scope0_id, "xj", input.label?.length, !_server_guard($scope0_reason, 2));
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
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | $uf__input_label << 3 | $uf__input_label << 5);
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
