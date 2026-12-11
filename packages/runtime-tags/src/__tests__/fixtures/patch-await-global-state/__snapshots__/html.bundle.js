// template.marko
const $setup = [[[
	"Pa",
	"a3",
	"1"
]], ["a1"]];
_shells({
	a3: "a3;D ;<p> </p>",
	a: [$setup, ";b%b D ;<!><!><button> </button>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let count = 0;
	_await($scope0_id, "a", Promise.resolve(count + $global$1.suffix), (v) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", v)}</p>`);
		_scope($scope1_id, {});
	}, 1, 1, 1, 0, 0, 0, 1);
	_html(`<button>${_text_mark($scope0_id, "c", count)}</button>${_el_mark($scope0_id, "b")}`);
	_fill_global_subscribe("a0", $scope0_id, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, { d: count });
}, 1);
