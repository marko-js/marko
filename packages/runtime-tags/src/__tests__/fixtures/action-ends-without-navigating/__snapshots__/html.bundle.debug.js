// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#11/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending ? "pending" : "idle")}</p><button>button</button>${_el_mark($scope0_id, "#button/1")}<a href=/next>modified</a>${_el_mark($scope0_id, "#a/2")}<a href=/next>keydown</a>${_el_mark($scope0_id, "#a/3")}<a href=/next target=_blank>blank</a>${_el_mark($scope0_id, "#a/4")}<a href=/next download>download</a>${_el_mark($scope0_id, "#a/5")}<a href=mailto:a@example.com>mailto</a>${_el_mark($scope0_id, "#a/6")}<a href=#top>fragment</a>${_el_mark($scope0_id, "#a/7")}<a href=/next>prevented</a>${_el_mark($scope0_id, "#a/8")}<form method=dialog><button>dialog</button></form>${_el_mark($scope0_id, "#form/9")}<a href=https://example.com/next>navigates</a>${_el_mark($scope0_id, "#a/10")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_go#12");
	_scope($scope0_id, { go }, "__tests__/template.marko", 0, { go: "1:10" });
}, 1);
