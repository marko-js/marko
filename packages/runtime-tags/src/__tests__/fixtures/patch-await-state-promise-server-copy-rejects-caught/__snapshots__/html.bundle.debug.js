// template.marko
const $template = "<button>fail</button><!><b> </b>";
const $walks = " b%bD l";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#5",
	"__tests__/template.marko/content#3"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D%c%;<p><!>:<!></p>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"], "__tests__/template.marko/subscribe/p#1"]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b%bD ;<button>fail</button><!><b> </b>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	let p = input.promise;
	_html(`<button>fail</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", x)}:${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label * 2, $scope0_reason, 1)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_label#2", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "9:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#2");
		}, 1, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), "__tests__/template.marko/subscribe/p#1", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<em>caught</em>");
	}, 0, "__tests__/template.marko/content#3", "__tests__/template.marko/shell#5");
	_html(`<b>${_text_mark($scope0_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/p#4", p);
	_scope($scope0_id, {
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:p/9": $p__closures
	}, "__tests__/template.marko", 0);
}, 1);
