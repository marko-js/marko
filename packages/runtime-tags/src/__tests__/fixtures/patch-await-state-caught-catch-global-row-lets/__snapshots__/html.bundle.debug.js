// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;b%;<!><!><!>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"], "__tests__/template.marko_2_p#0:7/subscribe"]]],
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell __tests__/template.marko_4_x#3:2/setup!__tests__/template.marko_4; D%c%;<b><!>:<!></b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	const $input_fail__closures = new Set();
	const $global$1 = $global();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_fail#0:6/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2"), $cg__input_fail && "__tests__/template.marko_1_input_fail#0:6/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", p, (x) => {
			const $scope3_id = _scope_id();
			_for_of([1, 2], (row) => {
				const $scope4_id = _scope_id();
				let draft = $global$1.label;
				_html(`<b${_attr("data-row", row, $scope4_id, "#b/0", 0, 0)}>${_text_mark($scope4_id, "#text/1", draft)}:${_text_mark($scope4_id, "#text/2", x, 2)}</b>${_el_mark($scope4_id, "#b/0")}`);
				_fill_global_subscribe("__tests__/template.marko_4_$global_label#0:19", $scope3_id);
				_script($scope4_id, "__tests__/template.marko_4_draft#5");
				_script($scope4_id, "__tests__/template.marko_4");
				_patch_let($scope4_id, "__tests__/template.marko_4_draft#5/fill", draft);
				_scope($scope4_id, {
					draft,
					_: _scope_with_id($scope3_id)
				}, "__tests__/template.marko", "12:8", { draft: "13:14" });
			}, 0, $scope3_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_4*shell", 0, 0);
			_scope($scope3_id, {}, "__tests__/template.marko", "11:6");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:4"), "__tests__/template.marko_2_p#0:7/subscribe", 0);
		_resume_branch($scope2_id);
	}, 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#8/fill", resolve);
	_scope($scope0_id, {
		p,
		resolve,
		"ClosureScopes:p/10": $p__closures,
		"ClosureScopes:input_fail/9": $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		p: "4:6",
		resolve: "5:6"
	});
}, 1);
