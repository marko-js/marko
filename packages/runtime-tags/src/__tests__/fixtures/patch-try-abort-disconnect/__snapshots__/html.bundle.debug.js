// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko/shell#5",
	"__tests__/template.marko/content#3",
	"__tests__/template.marko/content#2"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;Db%;<p>A:<!></p>",
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.a, (v) => {
			const $scope4_id = _scope_id();
			_html(`<p>A:${_text_mark($scope4_id, "#text/0", v, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "4:4");
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_a#1", 1);
		$wi__input_a && _subscribe(_unfilled_if($scope0_reason, 0) && $input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_a#1", 0);
		$wi__input_a && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<em>wait</em>");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("caught-a");
	}, "__tests__/template.marko/content#2", "__tests__/template.marko/content#3", "__tests__/template.marko/shell#5");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:input_a/7": $wi__input_a && _unfilled_if($scope0_reason, 0) && $input_a__closures
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
