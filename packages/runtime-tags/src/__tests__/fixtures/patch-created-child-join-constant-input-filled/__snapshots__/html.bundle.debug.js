// tags/child.marko
const $template$1 = "<p> </p><!><button class=t>t</button>";
const $walks$1 = "D l%b b";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;D l%b ;<p> </p><!><button class=t>t</button>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_b = _filled_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 1), $cg__input_b = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.a + input.b, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.b, _write_guard($scope0_reason, 2))}</i>`);
			$cg__input_b && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_b#3");
			_scope($scope1_id, {}, "__tests__/tags/child.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	$fg__input_b && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b#3", "input_b");
	(!_client_guard($scope0_reason, 1) || !$cg__input_b) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_a+input_b#2", (($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_a: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.a,
		input_b: input.b,
		open
	}, "__tests__/tags/child.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		open: "1:6"
	}) || ($fg__input_a && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = "<!><!><button class=n>+</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=n>+</button>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/n#4"],
		[],
		["#childScope/0>", $setup$1],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$1, $walks$1)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_y = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(34);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({
				a: "x",
				b: n
			});
			_patch_child_end();
			_set_scope_reason(38 | _updates_from($scope0_reason, 1) << 3);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
			child_default({
				a: input.y,
				b: n
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_y#3");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_y && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_y#3", "input_y");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		input_y: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.y,
		n
	}, "__tests__/template.marko", 0, {
		input_y: ["input.y"],
		n: "1:6"
	}) || $fg__input_y && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 1));
}, 1);
