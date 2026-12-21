// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#5",
	"",
	"__tests__/template.marko/content#2"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;D ;<em> </em>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";D%b D ;<main><!><button> </button></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	const $input_promise__closures = new Set();
	const $global$1 = $global();
	let n = 0;
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "4:6");
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_promise#1", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_promise#1", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", n + $global$1.brand)}</p>`);
		_fill_global_subscribe("__tests__/template.marko/global/$global_brand#6", $scope2_id, 1);
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:6"), "__tests__/template.marko/subscribe/n#3");
	}, void 0, "__tests__/template.marko/content#2");
	_html(`<button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/8": $n__closures,
		"ClosureScopes:input_promise/7": $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
