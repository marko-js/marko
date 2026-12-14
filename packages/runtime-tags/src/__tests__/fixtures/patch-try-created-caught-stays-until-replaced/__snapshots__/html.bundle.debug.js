// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;b%bD ;<!><!><span> </span>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_3*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell !__tests__/template.marko_4; b%;<button>toggle</button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 3), $cg__input_label = _client_guard($scope0_reason, 3), $wi__input_show__OR__input_fail__OR__input_label = _write_if($scope0_reason, 0), $ui__input_fail = _unfilled_if($scope0_reason, 2), $ui__input_label = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_fail__closures;
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_fail__closures ||= new Set();
			$input_label__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_if(() => {
					if (input.fail) {
						const $scope4_id = _scope_id();
						let open = true;
						_html(`<button>toggle</button>${_el_mark($scope4_id, "#button/0")}`);
						_if(() => {
							if (open) {
								const $scope5_id = _scope_id();
								_html(`<p>${_escape(boom("body"))}</p>`);
								_scope($scope5_id, {}, "__tests__/template.marko", "9:8");
								return 0;
							}
						}, $scope4_id, "#text/1", 1, 1, 0, 0, 1);
						_script($scope4_id, "__tests__/template.marko_4");
						_patch_let($scope4_id, "__tests__/template.marko_4_open#2/fill", open);
						_scope($scope4_id, { open }, "__tests__/template.marko", "6:6", { open: "7:12" });
						return 0;
					}
				}, $scope2_id, "#text/0", 1, $wg__input_fail, 1, 0, 0, ["__tests__/template.marko_4*shell"], $scope0_reason, 2);
				_html(`<span>${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label, $scope0_reason, 3)}</span>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:4/subscribe", $cg__input_fail);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:5/subscribe", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_fail__OR__input_label && _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:4"), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:4/subscribe", $wg__input_fail || $wg__input_label), $cg__input_label && "__tests__/template.marko_2_input_label#0:5/subscribe", $wg__input_fail || $wg__input_label);
				$wg__input_fail || $wg__input_label || _resume_branch($scope2_id);
			}, void 0, (err) => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "12:6");
			}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_2*content");
			$wi__input_show__OR__input_fail__OR__input_label && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_scope($scope0_id, {
		input_fail: $wi__input_show && ($ui__input_show || $ui__input_fail) && input.fail,
		input_label: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		"ClosureScopes:input_fail/6": _write_if($scope0_reason, 2) && ($ui__input_fail || $ui__input_show) && $input_fail__closures,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 3) && ($ui__input_label || $ui__input_show) && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_fail: ["input.fail"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_fail#4/subscribers", "input_fail"), _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#5/subscribers", "input_label"));
}, 1);
