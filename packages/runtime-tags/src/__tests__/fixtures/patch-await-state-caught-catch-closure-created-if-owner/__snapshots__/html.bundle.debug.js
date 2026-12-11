// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"], "__tests__/template.marko_3_p#0:9/subscribe"]]],
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_3*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 4), $wg__input_fail = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_fail = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_label = _server_guard($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	const $input_fail__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__l__closures = new Set();
			const l = input.label + "!";
			_filled_guard($scope0_reason, 3) && _patch_write($scope1_id, "PatchMarkedWrite:l", l, !$sg__input_label) && _patch_subscribers($scope1_id, "__tests__/template.marko_1_l#1/subscribers", "l");
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 4)}</p>`);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:8/subscribe", $cg__input_fail);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "10:4"), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:8/subscribe", $wg__input_fail);
				$wg__input_fail || _resume_branch($scope2_id);
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", p, (x) => {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "#text/0", l, _write_guard($scope0_reason, 3), $scope0_reason, 3)}:${_text_mark($scope4_id, "#text/1", x, 2)}</b>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_l#1:1/subscribe", $cg__input_label);
					_subscribe(_unfilled_if($scope0_reason, 3) && $if_content__l__closures, _scope($scope4_id, {}, "__tests__/template.marko", "13:8"), $cg__input_label && "__tests__/template.marko_4_l#1:1/subscribe");
				}, 1, 1);
				_subscribe($p__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "12:6"), "__tests__/template.marko_3_p#0:9/subscribe", 0);
				_resume_branch($scope3_id);
			}, 0, "__tests__/template.marko_3*content");
			$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:7/setup");
			_scope($scope1_id, {
				l,
				_: _scope_with_id($scope0_id),
				"ClosureScopes:l/14": _write_if($scope0_reason, 3) && $if_content__l__closures
			}, "__tests__/template.marko", "8:2", { l: "9:10" });
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:7/setup", "input_label");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label,
		input_fail: $wi__input_show && ($ui__input_show || $ui__input_fail) && input.fail,
		p,
		resolve,
		"ClosureScopes:p/13": $p__closures,
		"ClosureScopes:input_fail/12": _write_if($scope0_reason, 4) && ($ui__input_fail || $ui__input_show) && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_fail: ["input.fail"],
		p: "4:6",
		resolve: "5:6"
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_fail#8/subscribers", "input_fail"));
}, 1);
