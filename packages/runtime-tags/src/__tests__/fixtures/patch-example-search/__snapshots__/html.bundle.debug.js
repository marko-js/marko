// template.marko
const $template = "<form action=/search><input name=q></form><p>Results for: <!></p><!><!>";
const $walks = " D l Db%l%c";
const $setup = [[[
	"PatchTryBody:#text/4",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0", "__tests__/template.marko_0_search#12"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<ul> </ul>",
	"__tests__/template.marko_1_#text#0/await": "__tests__/template.marko_1_#text#0/await;D ;<ul> </ul>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D l Db%l%;<form action=/search><input name=q></form><p>Results for: <!></p><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_results = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_results__closures = new Set();
	let q = input.q ?? "";
	let [search, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#11/action");
	_html(`<form action=/search><input${_attr_input_value($scope0_id, "#input/1", q, _resume_scoped((_new_q) => q = _new_q, "__tests__/template.marko_0/valueChange", $scope0_id))} name=q>${_el_mark($scope0_id, "#input/1")}</form>${_el_mark($scope0_id, "#form/0")}<p${pending ? " class=pending" : ""}>Results for: ${_text_mark($scope0_id, "#text/3", input.q, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>${_el_mark($scope0_id, "#p/2")}`);
	_try($scope0_id, "#text/4", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.results, (r) => {
			const $scope3_id = _scope_id();
			_html(`<ul>${_text_mark($scope3_id, "#text/0", r, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</ul>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "8:4");
		}, 1, 2, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_results#0:8/subscribe", 1);
		$wi__input_results && _subscribe(_unfilled_if($scope0_reason, 1) && $input_results__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_1_input_results#0:8/subscribe", 0);
		$wi__input_results && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_search#12");
	_patch_let($scope0_id, "__tests__/template.marko_0_q#9/fill", q, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		q,
		search,
		"ClosureScopes:input_results/14": $wi__input_results && _unfilled_if($scope0_reason, 1) && $input_results__closures
	}, "__tests__/template.marko", 0, {
		q: "1:8",
		search: "2:10",
		"ControlledHandler:#input/1": ["valueChange"]
	});
}, 1);
