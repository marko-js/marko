// template.marko
const $template = "<button>set</button><p> </p><!><!>";
const $walks = " bD l%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_count#0:6/subscribe __tests__/template.marko_2_count#0:6_value#2/setup;D ;<span> </span>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; bD l%;<button>set</button><p> </p><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let $count__closures;
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		$count__closures ||= new Set();
		_await($scope1_id, "#text/0", resolveAfter(i, 1), (value) => {
			const $scope2_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 0);
			_html(`<span>${_text_mark($scope2_id, "#text/0", count + value)}</span>`);
			_patch_write($scope2_id, "PatchWrite:value", value, 1);
			_unfilled_if($scope0_reason, 0) && $cg__input_label && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:5/subscribe");
			_script($scope2_id, "__tests__/template.marko_2_input_label#0:5_value#2", 1, $fg__input_label, $fg__input_label && "^^input_label", "__tests__/template.marko_2_input_label#0:5_value#2/setup", $scope0_reason, 0);
			_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, { value }, "__tests__/template.marko", "6:4", { value: "6:10" }), $cg__input_label && "__tests__/template.marko_2_input_label#0:5/subscribe"), "__tests__/template.marko_2_count#0:6/subscribe");
		}, 1, 0, 0, 0, 0, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 0) && $input_label__closures,
		"ClosureScopes:count/8": $count__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
