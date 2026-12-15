// tags/large-label.marko
const $template$2 = "<strong><!> <!> <!></strong>";
const $walks$2 = "D%c%c%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/large-label.marko": "__tests__/tags/large-label.marko;D%c%c%;<strong><!> <!> <!></strong>" });
var large_label_default = _template("__tests__/tags/large-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<strong>${_text_mark($scope0_id, "#text/0", input.message, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "#text/1", input.count, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)} ${_text_mark($scope0_id, "#text/2", input.label, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</strong>`);
	_scope($scope0_id, {}, "__tests__/tags/large-label.marko", 0);
});

// tags/small-label.marko
const $template$1 = "<small><!> <!> <!></small>";
const $walks$1 = "D%c%c%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/small-label.marko": "__tests__/tags/small-label.marko;D%c%c%;<small><!> <!> <!></small>" });
var small_label_default = _template("__tests__/tags/small-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<small>${_text_mark($scope0_id, "#text/0", input.message, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "#text/1", input.count, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)} ${_text_mark($scope0_id, "#text/2", input.label, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</small>`);
	_scope($scope0_id, {}, "__tests__/tags/small-label.marko", 0);
});

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(error) {
	throw error;
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_count#0:8/subscribe",
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_large = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_large__closures = new Set();
	const $input_label__closures = new Set();
	const $count__closures = new Set();
	const $input_error__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_error#0:7/subscribe", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:2"), $cg__input_error && "__tests__/template.marko_2_input_error#0:7/subscribe", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_patch_write($scope1_id, "PatchMarkedWrite:err_message", err?.message);
		_dynamic_tag($scope1_id, "#text/0", _client_renders((2 | _updates_from($scope0_reason, 0)) << 1, 0) ? 0 : input.large ? large_label_default : small_label_default, {
			message: err.message,
			count,
			label: input.label
		});
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_large#0:5/subscribe");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:6/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_large#0:5_input_label#0:6_count#0:8_err_message#3/setup", "err_message" + (_filled_guard($scope0_reason, 1) ? " ^input_large" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_label" : ""));
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_large__closures, _scope($scope1_id, {
			err_message: err?.message,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "11:4", { err_message: ["err.message", "11:11"] }), $cg__input_large && "__tests__/template.marko_1_input_large#0:5/subscribe"), $cg__input_label && "__tests__/template.marko_1_input_label#0:6/subscribe"), "__tests__/template.marko_1_count#0:8/subscribe");
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#8/fill", count);
	_scope($scope0_id, {
		input_large: input.large,
		input_label: input.label,
		count,
		"ClosureScopes:input_large/9": _write_if($scope0_reason, 1) && $input_large__closures,
		"ClosureScopes:input_label/10": _write_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:count/12": $count__closures,
		"ClosureScopes:input_error/11": $wi__input_error && _unfilled_if($scope0_reason, 3) && $input_error__closures
	}, "__tests__/template.marko", 0, {
		input_large: ["input.large"],
		input_label: ["input.label"],
		count: "7:6"
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_large", input.large, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_large#5/subscribers", "input_large"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#6/subscribers", "input_label"));
}, 1);
