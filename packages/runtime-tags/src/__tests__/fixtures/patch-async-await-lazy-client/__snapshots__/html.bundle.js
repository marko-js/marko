// template.marko
const $setup = [[[
	"Tb",
	"a5",
	"",
	"a1"
]], ["a2"]];
_shells({
	a4: "a4;D ;<em> </em>",
	a5: [[[[
		"Pa",
		"a4",
		"1"
	], "a0"]], ";b%;<!><!><!>"],
	a: [$setup, ";E l%b ;<main><h1> </h1><!><button>Next</button></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("v0", n), (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", value)}</em>`);
			_scope($scope3_id, {});
		}, 1, 1, 1, 0, 0, 0, 1);
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a1");
	_html(`<button>Next</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		g: n,
		h: $n__closures
	});
}, 1);
