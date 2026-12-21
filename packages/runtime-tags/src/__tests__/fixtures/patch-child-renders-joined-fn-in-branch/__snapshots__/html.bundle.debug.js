// tags/label-view.marko
const $template$1 = "<!><!><span>x</span>";
const $walks$1 = "b%b b";
const $setup$1 = [[], ["__tests__/tags/label-view.marko/effect#0"]];
_shells({ "__tests__/tags/label-view.marko": "__tests__/tags/label-view.marko !__tests__/tags/label-view.marko/effect#0;b%b ;<!><!><span>x</span>" });
var label_view_default = _template("__tests__/tags/label-view.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_flag__OR__input_a__OR__input_b = _unfilled_if($scope0_reason, 3), $fg__input_flag__OR__input_a__OR__input_b = _filled_guard($scope0_reason, 3), $fg__input_flag = _filled_guard($scope0_reason, 4), $fg__input_a = _filled_guard($scope0_reason, 5), $fg__input_b = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	let open = true;
	const get = input.flag ? input.a : input.b;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", get(), _write_guard($scope0_reason, 3))}</p>`);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/label-view.marko/setup/get#3");
			_scope($scope1_id, {}, "__tests__/tags/label-view.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<span>x</span>${_el_mark($scope0_id, "#span/1")}`);
	_script($scope0_id, "__tests__/tags/label-view.marko/effect#0");
	$fg__input_flag__OR__input_a__OR__input_b && _patch_render($scope0_id, "__tests__/tags/label-view.marko/setup/get#3", "get");
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5) || !_client_guard($scope0_reason, 6)) && _patch_render($scope0_id, "__tests__/tags/label-view.marko/setup/input_flag+input_a+input_b#2", (($fg__input_flag ? " input_flag" : "") + ($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "")).slice(1), $scope0_reason, 3);
	_patch_let($scope0_id, "__tests__/tags/label-view.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_flag: _write_if($scope0_reason, 2) && $ui__input_flag__OR__input_a__OR__input_b && input.flag,
		input_a: _write_if($scope0_reason, 1) && $ui__input_flag__OR__input_a__OR__input_b && input.a,
		input_b: _write_if($scope0_reason, 0) && $ui__input_flag__OR__input_a__OR__input_b && input.b,
		open,
		get
	}, "__tests__/tags/label-view.marko", 0, {
		input_flag: ["input.flag"],
		input_a: ["input.a"],
		input_b: ["input.b"],
		open: "1:6",
		get: "2:8"
	}) || ($fg__input_flag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_flag", input.flag, !_server_guard($scope0_reason, 4)), $fg__input_a && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 5)), $fg__input_b && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 6)), $fg__input_flag__OR__input_a__OR__input_b && _patch_write($scope0_id, "PatchMarkedWrite:get", get, !_server_guard($scope0_reason, 3)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#2"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b`)($walks$1)};${((_w0) => `<!>${_w0}<button>toggle</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title);
	let upper = false;
	const up = _bind_resume(() => "U" + input.title, "__tests__/template.marko/fn/$up#0", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "__tests__/template.marko/fn/$low#1", $scope0_id);
	_set_scope_reason(6630 | ($uf__input_title << 3 | $uf__input_title << 13));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	label_view_default({
		a: upper ? up : low,
		b: low,
		flag: true
	});
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_render($scope0_id, "__tests__/template.marko/setup/upper+up+low#4", (($fg__input_title ? " up" : "") + ($fg__input_title ? " low" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/upper#3", upper);
	_scope($scope0_id, {
		input_title: input.title,
		upper,
		up,
		low,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		upper: "1:6",
		up: "2:8",
		low: "3:8"
	}) || ($fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:up", up, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:low", low, !$sg__input_title));
}, 1);
