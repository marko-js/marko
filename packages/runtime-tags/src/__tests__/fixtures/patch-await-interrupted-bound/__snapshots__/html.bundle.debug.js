// template.marko
const $template = "<button>edit</button><!><!>";
const $walks = " b%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_3*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_n#0:7/subscribe;D%c%;<p><!>:<!></p>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b%;<button>edit</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $title2__closures = new Set();
	const $n__closures = new Set();
	const $input_pending__closures = new Set();
	$fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label);
	const title = _bind_resume(function() {
		return input.label;
	}, "__tests__/template.marko_0/title", $scope0_id);
	let n = 0;
	_html(`<button>edit</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.pending, () => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", title(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope2_id, "#text/1", n, 2)}</p>`);
			_script($scope2_id, "__tests__/template.marko_2_title#0:6", 1, _filled_guard($scope0_reason, 0));
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_title#0:6/subscribe", $cg__input_label);
			_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $title2__closures, _scope($scope2_id, {}, "__tests__/template.marko", "5:4"), $cg__input_label && "__tests__/template.marko_2_title#0:6/subscribe"), "__tests__/template.marko_2_n#0:7/subscribe");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_pending#0:5/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_1_input_pending#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("waiting");
	}, void 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		input_label: input.label,
		title,
		n,
		"ClosureScopes:title/9": _write_if($scope0_reason, 0) && $title2__closures,
		"ClosureScopes:n/10": $n__closures,
		"ClosureScopes:input_pending/8": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_pending__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		title: "1:8",
		n: "2:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:title", title, !$sg__input_label);
}, 1);
