// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#6",
	"",
	"__tests__/template.marko/content#4"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 __tests__/template.marko/subscribe/open#2;b%;<!><!><!>",
	"__tests__/template.marko/shell#6": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b%;<button>t</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $open__closures = new Set();
	const $input_outer__closures = new Set();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.outer, (a) => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (open) {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label)}</span>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_label#3");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, {}, "__tests__/template.marko", "5:6"), "__tests__/template.marko/subscribe/input_label#3", $wg__input_label);
					return 0;
				}
			}, $scope2_id, "#text/0", 1, 1, 0, 0, 1);
			_subscribe($open__closures, _scope($scope2_id, {}, "__tests__/template.marko", "4:4"), "__tests__/template.marko/subscribe/open#2");
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_outer#1", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_outer#1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#4");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#5", open);
	_scope($scope0_id, {
		input_label: input.label,
		open,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures,
		"ClosureScopes:open/9": $open__closures,
		"ClosureScopes:input_outer/7": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_outer__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "1:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#8", "input_label");
}, 1);
