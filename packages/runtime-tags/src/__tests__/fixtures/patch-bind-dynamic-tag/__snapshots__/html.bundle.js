// tags/child.marko
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1 !b0;Db%l ;<span>Seen <!></span><button>+</button>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "a", count, 2)}</span><button>+</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "b0");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b3");
			const $countChange = input.on || void 0;
			_patch_let($scope1_id, "b2", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "wd", $countChange);
			_scope($scope1_id, {
				c: count,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				d: $countChange
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b1"], $scope0_reason, 0);
	$fg__input_on && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.on }) || $fg__input_on && $ui__input_show && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 1));
});

// tags/store.marko
const $setup$1 = [[]];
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

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `0${_w0}&D l%c`)("")};${((_w0) => `${_w0}<p> </p><!><!>`)("")}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 1), $fg__input_show = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let store = store_default({});
	_var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", store.last)}</p>`);
	_dynamic_tag($scope0_id, "d", _client_renders($scope0_reason, 0) ? 0 : input.title && child_default, {
		show: input.show,
		on: store.set
	}, 8);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a1", (($fg__input_title ? " g" : "") + ($fg__input_show ? " h" : "")).slice(1));
	_scope($scope0_id, {
		g: input.title,
		h: input.show,
		k: _write_if($scope0_reason, 0) && store?.set,
		a: _existing_scope($childScope)
	}) || ($fg__input_title && _patch_write($scope0_id, "xg", input.title, !_server_guard($scope0_reason, 1)), $fg__input_show && _patch_write($scope0_id, "xh", input.show, !_server_guard($scope0_reason, 2)));
}, 1);
