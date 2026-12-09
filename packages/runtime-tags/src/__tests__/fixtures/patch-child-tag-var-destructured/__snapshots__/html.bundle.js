// tags/counter/index.marko
_shells({ b: "b !;Db%;<span>box <!></span>" });
_stateful_return("b");
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<span>box ${_text_mark($scope0_id, "a", count, 2)}</span>`);
	const $return = {
		value: count,
		valueChange: _resume_scoped(function(v) {
			count = v;
		}, "b0", $scope0_id)
	};
	_patch_let($scope0_id, "b1", count);
	_scope($scope0_id, {});
	return $return;
});

// template.marko
_shells({ a: "a !a2;D%b ;<main><!><button class=toggle>t</button></main>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			let { valueChange: $valueChange, value } = counter_default({});
			_var($scope1_id, "b", $childScope, "a0");
			_patch_child_end();
			_html(`<p>${_text_mark($scope1_id, "c", value)}</p><button class=reset>r</button>${_el_mark($scope1_id, "d")}`);
			_script($scope1_id, "a1");
			_scope($scope1_id, {
				g: $valueChange,
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", show);
	_scope($scope0_id, { c: show });
}, 1);
