// tags/pill.marko
const $template$1 = "<b class=pill><!>:<!></b><button class=inc>+</button>";
const $walks$1 = "D%c%l b";
const $setup$1 = [[], ["__tests__/tags/pill.marko/effect#0"]];
_shells({ "__tests__/tags/pill.marko": "__tests__/tags/pill.marko !__tests__/tags/pill.marko/effect#0;D%c%l ;<b class=pill><!>:<!></b><button class=inc>+</button>" });
var pill_default = _template("__tests__/tags/pill.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.start;
	_html(`<b class=pill>${_text_mark($scope0_id, "#text/0", input.text, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope0_id, "#text/1", n, 2)}</b><button class=inc>+</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/pill.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/pill.marko/fill/n#1", n);
	_scope($scope0_id, { n }, "__tests__/tags/pill.marko", 0, { n: "1:6" });
});

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko/shell#0": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#3"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2,<em>closed</em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.promise, (value) => {
				const $scope3_id = _scope_id();
				_set_scope_reason(_updates_from($scope0_reason, 2) << 3);
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
				pill_default({
					text: value,
					start: 2
				});
				_patch_child_end();
				_scope($scope3_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "3:6");
			}, 1, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_promise#1");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<em>closed</em>");
			$wi__input_show && _scope($scope2_id, {}, "__tests__/template.marko", "7:4");
			return 1;
		}
	}, $scope0_id, "#main/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#0", "__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_show)}`);
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_promise#1", "input_promise");
	_scope($scope0_id, { input_promise: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise }, "__tests__/template.marko", 0, { input_promise: ["input.promise"] }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
