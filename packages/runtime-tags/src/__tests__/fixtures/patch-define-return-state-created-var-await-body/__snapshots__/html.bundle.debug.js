// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 >>#childScope/0>__tests__/template.marko/subscribe/n#2;0&D%c%;<span><!>:<!></span>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b D ;<!><!><button> </button>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"]
});
_stateful_return("__tests__/template.marko/content#1");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 1;
	const Thing = { content: _content("__tests__/template.marko/content#1", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko/subscribe/n#2", 0);
		_resume_branch($scope2_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.promise, (v) => {
				const $scope3_id = _scope_id();
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0, 1, $scope0_id);
				let value = Thing.content({});
				_var($scope3_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/value#3");
				_patch_child_end($childScope, $scope0_id);
				_html(`<span>${_text_mark($scope3_id, "#text/2", v, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope3_id, "#text/3", value, 2)}</span>`);
				_scope($scope3_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
			}, 1, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_promise#6");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
	_html(`<button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_promise#6", "input_promise");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		input_promise: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise,
		n,
		"ClosureScopes:n/9": $n__closures
	}, "__tests__/template.marko", 0, {
		input_promise: ["input.promise"],
		n: "1:6"
	}) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
