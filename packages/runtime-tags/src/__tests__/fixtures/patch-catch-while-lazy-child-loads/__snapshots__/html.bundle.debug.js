// child.marko
const $template$1 = "<em>child</em>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/child.marko": "__tests__/child.marko,<em>child</em>" });
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<em>child</em>");
});

// template.marko
const $template = "<button>open</button><!><!>";
const $walks = " b%c";
function check(fail) {
	if (fail) throw new Error("boom");
	return "ok";
}
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_open#0:5/subscribe;D l%;<p> </p><!><!>",
	"__tests__/template.marko": [$setup, "; b%;<button>open</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	const $open__closures = new Set();
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", check(input.fail), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_if(() => {
			if (open) {
				const $scope4_id = _scope_id();
				_patch_child(0, "#childScope/1");
				$Child_withLoadAssets({});
				_patch_child_end();
				_scope($scope4_id, {}, "__tests__/template.marko", "11:4");
				return 0;
			}
		}, $scope1_id, "#text/1");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_fail#0:4/subscribe", $cg__input_fail);
		_subscribe($open__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2"), $cg__input_fail && "__tests__/template.marko_1_input_fail#0:4/subscribe"), "__tests__/template.marko_1_open#0:5/subscribe");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>loading</i>");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<b>caught</b>");
	}, "__tests__/template.marko_2*content", "__tests__/template.marko_3*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#5/fill", open);
	_scope($scope0_id, {
		"ClosureScopes:input_fail/6": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_fail__closures,
		"ClosureScopes:open/7": $open__closures
	}, "__tests__/template.marko", 0);
}, 1);
