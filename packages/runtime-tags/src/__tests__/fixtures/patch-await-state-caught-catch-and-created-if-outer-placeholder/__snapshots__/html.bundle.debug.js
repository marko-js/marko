// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_7*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content;D%c%;<s><!>:<!></s>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<p> </p>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"], "__tests__/template.marko_2_p#0:9/subscribe"]]],
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_4*content",
		"__tests__/template.marko_2*content"
	]]], ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	"__tests__/template.marko_5*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_6*content"], "__tests__/template.marko_5_p#0:9/subscribe"]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 4), $wg__input_label = _write_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 5), $wg__input_show = _write_guard($scope0_reason, 5), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	const $input_fail__closures = new Set();
	const $input_show__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "#text/0", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_label#0:6/subscribe");
			_unfilled_if($scope0_reason, 4) && $cg__input_fail && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_fail#0:7/subscribe");
			_patch_render($scope4_id, "__tests__/template.marko_4_input_label#0:6_input_fail#0:7/setup", ((_filled_guard($scope0_reason, 3) ? " ^^input_label" : "") + (_filled_guard($scope0_reason, 4) ? " ^^input_fail" : "")).slice(1), $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope4_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id),
				"ClosureSignalIndex:input_label/11": $wi__input_label && 1
			}, "__tests__/template.marko", "10:4"), $cg__input_label && "__tests__/template.marko_4_input_label#0:6/subscribe", $wg__input_label__OR__input_fail), $cg__input_fail && "__tests__/template.marko_4_input_fail#0:7/subscribe", $wg__input_label__OR__input_fail);
			$wg__input_label__OR__input_fail || _resume_branch($scope4_id);
		}, void 0, () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", p, (x) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 3)}:${_text_mark($scope3_id, "#text/1", x, 2)}</b>`);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_label#0:6/subscribe", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {}, "__tests__/template.marko", "13:8"), $cg__input_label && "__tests__/template.marko_3_input_label#0:6/subscribe");
			}, 1, 1);
			_subscribe($p__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "12:6"), "__tests__/template.marko_2_p#0:9/subscribe", 0);
			_resume_branch($scope2_id);
		}, 0, "__tests__/template.marko_2*content");
		_if(() => {
			if (input.show) {
				const $scope5_id = _scope_id();
				_await($scope5_id, "#text/0", p, (y) => {
					const $scope6_id = _scope_id();
					_html(`<s>${_text_mark($scope6_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 3)}:${_text_mark($scope6_id, "#text/1", y, 2)}</s>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope6_id, "__tests__/template.marko_6_input_label#0:6/subscribe", $cg__input_label);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope6_id, { "ClosureSignalIndex:input_label/11": $wi__input_label && 2 }, "__tests__/template.marko", "19:6"), $cg__input_label && "__tests__/template.marko_6_input_label#0:6/subscribe");
				}, 1, 1);
				_subscribe($p__closures, _scope($scope5_id, {
					_: _scope_with_id($scope1_id),
					"ClosureSignalIndex:p/14": 1
				}, "__tests__/template.marko", "18:4"), "__tests__/template.marko_5_p#0:9/subscribe", 0);
				_resume_branch($scope5_id);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_5*shell"], $scope0_reason, 5);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:8/subscribe", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2"), $cg__input_show && "__tests__/template.marko_1_input_show#0:8/subscribe", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope7_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_7*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_scope($scope0_id, {
		input_label: input.label,
		input_fail: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		p,
		resolve,
		"ClosureScopes:input_label/11": $wi__input_label && $input_label__closures,
		"ClosureScopes:p/14": $p__closures,
		"ClosureScopes:input_fail/12": _write_if($scope0_reason, 4) && $ui__input_label__OR__input_fail && $input_fail__closures,
		"ClosureScopes:input_show/13": _write_if($scope0_reason, 5) && _unfilled_if($scope0_reason, 5) && $input_show__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_fail: ["input.fail"],
		p: "4:6",
		resolve: "5:6"
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#6/subscribers", "input_label"), _filled_guard($scope0_reason, 4) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 4)));
}, 1);
