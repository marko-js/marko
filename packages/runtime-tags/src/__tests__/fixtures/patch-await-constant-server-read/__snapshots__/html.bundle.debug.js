// template.marko
const $template = "<!><!><button>interactive</button>";
const $walks = "b%b b";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#2"]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;D%c%;<p><!>:<!></p>",
	"__tests__/template.marko": [$setup, ";b%b ;<!><!><button>interactive</button>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", Promise.resolve(1), (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)}:${_text_mark($scope1_id, "#text/1", x, 0, 0, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {}, "__tests__/template.marko", "1:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, 0);
	_html(`<button>interactive</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:input_label/5": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures }, "__tests__/template.marko", 0);
}, 1);
