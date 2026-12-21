// helper.ts
let thing = false;

// tags/struct/index.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/struct/index.marko": "__tests__/tags/struct/index.marko;b%;<!><!><!>",
	"__tests__/tags/struct/index.marko/shell#0": "__tests__/tags/struct/index.marko/shell#0,<div>a</div>",
	"__tests__/tags/struct/index.marko/shell#1": "__tests__/tags/struct/index.marko/shell#1,<span>b</span>"
});
var struct_default = _template("__tests__/tags/struct/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_mode = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.mode) {
			const $scope1_id = _scope_id();
			_html("<div>a</div>");
			$wi__input_mode && _scope($scope1_id, {}, "__tests__/tags/struct/index.marko", "1:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<span>b</span>");
			$wi__input_mode && _scope($scope2_id, {}, "__tests__/tags/struct/index.marko", "4:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/struct/index.marko/shell#0", "__tests__/tags/struct/index.marko/shell#1"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/struct/index.marko", 0);
});

// template.marko
const $template = "<main><!><button>t</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>t</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			struct_default({ mode: false });
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "2:6" });
}, 1);
