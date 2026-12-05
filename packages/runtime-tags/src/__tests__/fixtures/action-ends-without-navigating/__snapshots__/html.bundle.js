// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "a0");
	_html(`<p>${_text_mark($scope0_id, "a", pending ? "pending" : "idle")}</p><button>button</button>${_el_mark($scope0_id, "b")}<a href=/next>modified</a>${_el_mark($scope0_id, "c")}<a href=/next>keydown</a>${_el_mark($scope0_id, "d")}<a href=/next target=_blank>blank</a>${_el_mark($scope0_id, "e")}<a href=/next download>download</a>${_el_mark($scope0_id, "f")}<a href=mailto:a@example.com>mailto</a>${_el_mark($scope0_id, "g")}<a href=#top>fragment</a>${_el_mark($scope0_id, "h")}<a href=/next>prevented</a>${_el_mark($scope0_id, "i")}<form method=dialog><button>dialog</button></form>${_el_mark($scope0_id, "j")}<a href=https://example.com/next>navigates</a>${_el_mark($scope0_id, "k")}`);
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_scope($scope0_id, { m: go });
}, 1);
