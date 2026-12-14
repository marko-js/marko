// tags/store.marko
const $setup$2 = [[]];
_shells({ c: "c !," });
_stateful_return("c");
var store_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	const $return = {
		last,
		set: _resume_scoped(function(next) {
			last = next;
		}, "c0", $scope0_id)
	};
	_patch_let($scope0_id, "c1", last);
	return $return;
});

// tags/child.marko
const $template = "<button><!> <!></button>";
const $walks = " D%c%l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; D%c%;<button><!> <!></button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)} ${_text_mark($scope0_id, "c", input.s.last, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { f: input.s }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.s, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$2],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `0${_w0}&/${_w1}&`)("", $walks)};${((_w0, _w1) => `${_w0}${_w1}`)("", $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let s = store_default({});
	_var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_set_scope_reason(10 | _updates_from($scope0_reason, 0) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	child_default({
		s,
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
