// tags/label-view.marko
const $template$2 = "<output></output>";
const $setup$2 = [[]];
_shells({ c: "c; ;<output></output>" });
var label_view_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0", 1, $fg__input);
	_scope($scope0_id, { c: input }) || $fg__input && _patch_write($scope0_id, "xc", input, !_server_guard($scope0_reason, 0));
});

// tags/mid.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ d: [$setup$1, `;${((_w0) => `/${_w0}&`)(" b")};${$template$2}`] });
var mid_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	label_view_default({ get: input.get });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// tags/child.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>inc</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["b2"],
	["a>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button>inc</button>`)($template$1)}`] });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0), $fg__input_upper = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !$sg__input_title);
	let n = 0;
	const up = _resume_scoped(() => "U" + input.title + n, "b0", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "b1", $scope0_id);
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	mid_default({ get: input.upper ? up : low });
	_patch_child_end();
	_html(`<button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b2");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b3", $fg__input_title && "e");
	_patch_render($scope0_id, "b4", (($fg__input_upper ? " f" : "") + ($fg__input_title ? " j" : "")).slice(1));
	_patch_let($scope0_id, "b5", n);
	_scope($scope0_id, {
		e: input.title,
		f: input.upper,
		g: n,
		i: _write_if($scope0_reason, 1) && up,
		j: low,
		a: _existing_scope($childScope)
	}) || ($fg__input_upper && _patch_write($scope0_id, "xf", input.upper, !_server_guard($scope0_reason, 1)), $fg__input_title && _patch_write($scope0_id, "xj", low, !$sg__input_title));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on = _unfilled_if($scope0_reason, 1), $wi__input_on = _write_if($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2), $fg__input_upper = _filled_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({
				title: input.title,
				upper: input.upper
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	$fg__input_title && $cg__input_on && _patch_render($scope0_id, "a0", "e");
	$fg__input_upper && $cg__input_on && _patch_render($scope0_id, "a1", "f");
	_scope($scope0_id, {
		e: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.title,
		f: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.upper
	}) || ($fg__input_title && $ui__input_on && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2)), $fg__input_upper && $ui__input_on && _patch_write($scope0_id, "xf", input.upper, !_server_guard($scope0_reason, 3)));
}, 1);
