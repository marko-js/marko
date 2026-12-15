// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_3*content"
]]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%b%;<!><!><!><!>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<em> </em>",
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell !__tests__/template.marko_4; b%;<button>toggle</button><!><!>",
	"__tests__/template.marko_5*shell": "__tests__/template.marko_5*shell,<span>off</span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $wi__input_show__OR__input_label = _write_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_show__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope4_id = _scope_id();
				let open = true;
				_html(`<button>toggle</button>${_el_mark($scope4_id, "#button/0")}`);
				_if(() => {
					if (open) {
						const $scope6_id = _scope_id();
						_html(`<p>${_escape(boom("branch"))}</p>`);
						_scope($scope6_id, {}, "__tests__/template.marko", "8:6");
						return 0;
					}
				}, $scope4_id, "#text/1", 1, 1, 0, 0, 1);
				_script($scope4_id, "__tests__/template.marko_4");
				_patch_let($scope4_id, "__tests__/template.marko_4_open#2/fill", open);
				_scope($scope4_id, { open }, "__tests__/template.marko", "5:4", { open: "6:10" });
				return 0;
			} else {
				const $scope5_id = _scope_id();
				_html("<span>off</span>");
				$wi__input_show && _scope($scope5_id, {}, "__tests__/template.marko", "10:4");
				return 1;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_4*shell", "__tests__/template.marko_5*shell"], $scope0_reason, 1);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}</em>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:4/subscribe", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_label && _scope_with_id($scope1_id) }, "__tests__/template.marko", "13:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:4/subscribe", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:3/subscribe", $cg__input_show);
		$wi__input_show__OR__input_label && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_show && "__tests__/template.marko_1_input_show#0:3/subscribe", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_label && _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope3_id, {}, "__tests__/template.marko", "16:4");
	}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 2) && ($ui__input_label || $ui__input_show) && $input_label__closures,
		"ClosureScopes:input_show/5": $wi__input_show && $ui__input_show && $input_show__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label");
}, 1);
