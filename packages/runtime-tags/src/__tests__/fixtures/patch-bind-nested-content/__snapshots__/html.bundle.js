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

// tags/frame.marko
const $template = "<section><!></section>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<section><!></section>" });
var frame_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$2],
	["d>", $setup$1]
];
_shells({
	a5: "a5;b%;<!><!><!>",
	a6: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template}`],
	a: [$setup, `;${((_w0, _w1) => `0${_w0}&D l/${_w1}&`)("", "D%l")};${((_w0, _w1) => `${_w0}<p> </p>${_w1}`)("", $template)}`],
	a4: "a4 a3!a1;Db%l ;<span>Seen <!></span><button>+</button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $store_set__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let store = store_default({});
	_var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", store.last)}</p>`);
	_set_scope_reason(0);
	const $childScope3 = _peek_scope_id($scope0_id, "d", 2);
	frame_default({ content: _content("a6", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
		frame_default({ content: _content("a5", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					let count = 0;
					_html(`<span>Seen ${_text_mark($scope3_id, "a", count, 2)}</span><button>+</button>${_el_mark($scope3_id, "b")}`);
					_script($scope3_id, "a1");
					const $countChange = store.set || void 0;
					_patch_let($scope3_id, "a2", count, $countChange, 0, 0);
					_subscribe($store_set__closures, _scope($scope3_id, {
						c: count,
						_: _scope_with_id($scope2_id),
						d: $countChange
					}), "a3");
					return 0;
				}
			}, $scope2_id, "a", 1, $wg__input_show, 1, 0, 0, ["a4"], $scope0_reason, 0);
			$cg__input_show && _patch_render($scope2_id, "a7");
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_show && "a7", $wg__input_show);
			$wg__input_show || _resume_branch($scope2_id);
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope2)
		});
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		j: $wi__input_show && store?.set,
		a: _existing_scope($childScope),
		l: $store_set__closures,
		k: $wi__input_show && _unfilled_if($scope0_reason, 0) && $input_show__closures,
		d: _existing_scope($childScope3)
	});
}, 1);
