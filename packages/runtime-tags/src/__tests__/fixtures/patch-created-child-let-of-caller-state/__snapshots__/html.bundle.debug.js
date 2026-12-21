// tags/kid.marko
const $template$2 = "<p><!>:<!>:<!></p><button class=k>k</button>";
const $walks$2 = "D%c%c%l b";
const $setup$2 = [[], ["__tests__/tags/kid.marko/effect#0"]];
_shells({ "__tests__/tags/kid.marko": "__tests__/tags/kid.marko !__tests__/tags/kid.marko/effect#0;D%c%c%l ;<p><!>:<!>:<!></p><button class=k>k</button>" });
var kid_default = _template("__tests__/tags/kid.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let k = input.v.toFixed(1);
	const doubled = input.v.toFixed(2);
	_html(`<p>${_text_mark($scope0_id, "#text/0", k)}:${_text_mark($scope0_id, "#text/1", doubled, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</p><button class=k>k</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/tags/kid.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/kid.marko/fill/k#1", k);
	_scope($scope0_id, { k }, "__tests__/tags/kid.marko", 0, { k: "1:6" });
});

// tags/holder.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<button class=inc>inc</button>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$2);
const $setup$1 = [
	[],
	["__tests__/tags/holder.marko/effect#0"],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/holder.marko": [$setup$1, `;${((_w0) => `/${_w0}& b`)($walks$2)};${((_w0) => `${_w0}<button class=inc>inc</button>`)($template$2)}`] });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.start;
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	kid_default({
		v: n,
		label: input.label
	});
	_patch_child_end();
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/holder.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/holder.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/holder.marko", 0, { n: "1:6" });
});

// template.marko
const $template = "<div></div>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<div></div>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			holder_default({
				start: input.start,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_start#1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#2");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#div/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "#div/0", $wg__input_show)}`);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_start#1", "input_start");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#2", "input_label");
	_scope($scope0_id, {
		input_start: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		input_label: ["input.label"]
	}) || ($fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 2)), $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
