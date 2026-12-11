// template.marko
const $template = "<button class=break>break</button><!><!>";
const $walks = " b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/1", "__tests__/template.marko_3*content"], "__tests__/template.marko_2_p#0:7/subscribe"]]],
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_broken#0:8/subscribe;D ;<p> </p>",
	"__tests__/template.marko": [$setup, "; b%;<button class=break>break</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	const $input_fail__closures = new Set();
	const $input_label__closures = new Set();
	const $broken__closures = new Set();
	let p = input.promise;
	let broken = false;
	_html(`<button class=break>break</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", broken ? boom("client") : input.fail ? boom(input.label) : "ok")}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_fail#0:5/subscribe");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:6/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_fail#0:5_input_label#0:6_broken#0:8/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_fail" : "") + (_filled_guard($scope0_reason, 3) ? " ^input_label" : "")).slice(1));
		_subscribe($broken__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_fail && "__tests__/template.marko_1_input_fail#0:5/subscribe"), $cg__input_label && "__tests__/template.marko_1_input_label#0:6/subscribe"), "__tests__/template.marko_1_broken#0:8/subscribe");
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = new Set();
		_html(`<i>${_text_mark($scope2_id, "#text/0", err.message, 1, 4, 0)}</i>`);
		_await($scope2_id, "#text/1", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}:${_text_mark($scope3_id, "#text/1", x, 2)}</b>`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {}, "__tests__/template.marko", "11:6"), "__tests__/template.marko_3_err_message#2:4/subscribe");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"ClosureScopes:err_message/13": $wi__err_message && _unfilled_if($scope2_reason, 0) && $catch_content__err_message__closures
		}, "__tests__/template.marko", "9:4"), "__tests__/template.marko_2_p#0:7/subscribe");
	}, 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_broken#8/fill", broken);
	_scope($scope0_id, {
		input_fail: input.fail,
		input_label: input.label,
		p,
		broken: _write_if($scope0_reason, 0) && broken,
		"ClosureScopes:p/11": $p__closures,
		"ClosureScopes:input_fail/9": _write_if($scope0_reason, 2) && $input_fail__closures,
		"ClosureScopes:input_label/10": _write_if($scope0_reason, 3) && $input_label__closures,
		"ClosureScopes:broken/12": $broken__closures
	}, "__tests__/template.marko", 0, {
		input_fail: ["input.fail"],
		input_label: ["input.label"],
		p: "4:6",
		broken: "5:6"
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
