// tags/child.marko
const $template = "<button class=x>toggle</button><!><!><!>";
const $walks = " b%b%c";
const $setup = [[], ["b2"]];
_shells({
	b: "b !b2; b%b%;<button class=x>toggle</button><!><!><!>",
	b1: "b1,<body><p>document</p></body>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const k = 5;
	const label = input.label + "!";
	let open = input.start % 2 === 0;
	_html(`<button class=x>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<p class=o>${_escape(k)} ${_text_mark($scope1_id, "b", label, _write_guard($scope0_reason, 0) * 2)}</p>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_if(() => {
		if (input.doc) {
			const $scope2_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 2) && _scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["b1"], $scope0_reason, 2);
	_script($scope0_id, "b2");
	_patch_write($scope0_id, "wi", k, 1);
	$fg__input_label && _patch_render($scope0_id, "b0", "j");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "b3", open);
	_scope($scope0_id, {
		i: k,
		j: label,
		k: open
	}) || $fg__input_label && _patch_write($scope0_id, "xj", label, !_server_guard($scope0_reason, 0));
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
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 3) << 3);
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
