// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!><!>";
const $walks = " b b%b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/3",
	"__tests__/template.marko_5*content",
	"__tests__/template.marko_3*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content __tests__/template.marko_6_x#2:2/subscribe;D%c%;<i><!>:<!></i>",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<p> </p>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"], "__tests__/template.marko_3_p#0:10/subscribe"]]],
	"__tests__/template.marko_2*content": [[[[
		"PatchAwaitBody:#text/0",
		"__tests__/template.marko_6*content",
		"1"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b b%b%;<button class=open>pend</button><button class=settle>settle</button><!><!><!>"],
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:10/setup"]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 4), $wg__input_fail = _write_guard($scope0_reason, 4), $wi__input_label = _write_if($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	const $input_fail__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", p, (x) => {
				const $scope2_id = _scope_id();
				const $await_content__x__closures = new Set();
				let q = input.label;
				_await($scope2_id, "#text/0", q, (y) => {
					const $scope6_id = _scope_id();
					_html(`<i>${_text_mark($scope6_id, "#text/0", y)}:${_text_mark($scope6_id, "#text/1", x, 2)}</i>`);
					_subscribe($await_content__x__closures, _scope($scope6_id, {}, "__tests__/template.marko", "11:6"), "__tests__/template.marko_6_x#2:2/subscribe");
				}, 1, 1, 0, 0, 0, 0, 1);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:8/subscribe", $cg__input_label);
				_filled_guard($scope0_reason, 3) && _patch_let($scope2_id, "__tests__/template.marko_2_q#3/fill", q);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { "ClosureScopes:x/15": $await_content__x__closures }, "__tests__/template.marko", "9:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:8/subscribe", 0);
				_resume_branch($scope2_id);
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_try($scope0_id, "#text/3", () => {
		const $scope5_reason = _scope_reason();
		const $scope5_id = _scope_id();
		_html(`<p>${_text_mark($scope5_id, "#text/0", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 4)}</p>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_fail#0:9/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _scope($scope5_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "16:2"), $cg__input_fail && "__tests__/template.marko_5_input_fail#0:9/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope5_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "#text/0", p, (z) => {
			const $scope4_id = _scope_id();
			let m = input.label;
			_html(`<b>${_text_mark($scope4_id, "#text/0", m, 1, $cg__input_label << 1, 0)}:${_text_mark($scope4_id, "#text/1", z, 2)}</b>`);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_label#0:8/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope4_id, { "ClosureSignalIndex:input_label/12": $wi__input_label && 1 }, "__tests__/template.marko", "19:6"), $cg__input_label && "__tests__/template.marko_4_input_label#0:8/subscribe");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "18:4"), "__tests__/template.marko_3_p#0:10/subscribe", 0);
		_resume_branch($scope3_id);
	}, 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#10/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#11/fill", resolve);
	_scope($scope0_id, {
		input_label: input.label,
		p,
		resolve,
		"ClosureScopes:input_label/12": $wi__input_label && $input_label__closures,
		"ClosureScopes:p/14": $p__closures,
		"ClosureScopes:input_fail/13": $wi__input_fail && _unfilled_if($scope0_reason, 4) && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "4:6",
		resolve: "5:6"
	}) || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#8/subscribers", "input_label");
}, 1);
