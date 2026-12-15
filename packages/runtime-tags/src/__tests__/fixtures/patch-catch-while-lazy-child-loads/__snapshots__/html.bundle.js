// child.marko
_shells({ a: "a,<em>child</em>" });
var child_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<em>child</em>");
});

// template.marko
function check(fail) {
	if (fail) throw new Error("boom");
	return "ok";
}
withLoadAssets(() => child_default, "a", flush, "_a");
const $setup = [[[
	"Tb",
	"b4",
	"b3",
	"b2"
]], ["b5"]];
_shells({
	b3: "b3",
	b4: "b4 b1;D l%;<p> </p><!><!>",
	b: [$setup, "; b%;<button>open</button><!><!>"]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", check(input.fail), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_if(() => {}, $scope1_id, "b");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b0", $cg__input_fail);
		_subscribe($open__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_fail && "b0"), "b1");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<b>caught</b>");
	}, "b2", "b3", "b4");
	_script($scope0_id, "b5");
	_patch_let($scope0_id, "b6", open);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_fail__closures,
		h: $open__closures
	});
}, 1);
