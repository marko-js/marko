// tags/widget/index.marko
const $setup = [[[
	"Ta",
	"b1",
	"b0"
]]];
_shells({
	b0: "b0",
	b1: "b1,<em>ok</em>",
	b: [$setup, ";b%;<!><!><!>"]
});
var widget_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		_scope_id();
		_html("<em>ok</em>");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<em>bad</em>");
	}, 0, "b0", "b1");
});

// template.marko
_shells({ a: "a !a0;D%b ;<main><!><button>t</button></main>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_patch_child(0);
			widget_default({});
			_patch_child_end();
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button>t</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", show);
	_scope($scope0_id, { c: show });
}, 1);
