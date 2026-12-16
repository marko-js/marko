// template.marko
const $template = "<a href=/1 class=one>1</a><a href=/3 class=plain>3</a><p><!>|<!></p><!><!>";
const $walks = " cD%c%l%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<b> </b>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; cD%c%l%;<a href=/1 class=one>1</a><a href=/3 class=plain>3</a><p><!>|<!></p><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"",
		"__tests__/template.marko_3*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_slow = _write_if($scope0_reason, 1), $wg__input_slow = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_slow__closures = new Set();
	let page = input.page;
	let [save, saving] = _action($scope0_id, "__tests__/template.marko_0_$pattern#10/action");
	_html(`<a href=/1 class=one>1</a>${_el_mark($scope0_id, "#a/0")}<a href=/3 class=plain>3</a><p>${_text_mark($scope0_id, "#text/1", page)}|${_text_mark($scope0_id, "#text/2", saving ? "saving" : "idle", 2, 0, 0)}</p>`);
	_if(() => {
		if (input.slow) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.slow, (v) => {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "#text/0", v, $wg__input_slow, $scope0_reason, 1)}</b>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "8:6");
				}, 1, 0, 0, 0, $scope0_reason, 1);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_slow#0:7/subscribe", 1);
				$wi__input_slow && _subscribe(_unfilled_if($scope0_reason, 1) && $input_slow__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_2_input_slow#0:7/subscribe", 0);
				$wi__input_slow && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("wait");
			}, void 0, "__tests__/template.marko_3*content");
			$wi__input_slow && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, $wg__input_slow, 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_write($scope0_id, "PatchWrite:save", save, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_page#8/fill", page, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		page,
		save,
		"ClosureScopes:input_slow/13": $wi__input_slow && _unfilled_if($scope0_reason, 1) && $input_slow__closures
	}, "__tests__/template.marko", 0, {
		page: "1:8",
		save: "2:10"
	});
}, 1);
